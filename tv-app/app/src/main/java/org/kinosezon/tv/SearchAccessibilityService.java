package org.kinosezon.tv;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.graphics.Rect;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.KeyEvent;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.List;
import java.util.Locale;

/** Открывает поиск в поддерживаемом TV-приложении и подставляет название фильма. */
public class SearchAccessibilityService extends AccessibilityService {
    private static final long REQUEST_LIFETIME_MS = 60_000;
    private static final long SEARCH_CLICK_PAUSE_MS = 1_500;
    private static final String PRIME_VIDEO_PACKAGE = "com.amazon.amazonvideo.livingroom";

    private final Handler handler = new Handler(Looper.getMainLooper());
    private long lastSearchClickAt;
    private long lastKinosesonLaunchAt;

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        CharSequence eventPackage = event.getPackageName();
        if (eventPackage != null && PRIME_VIDEO_PACKAGE.contentEquals(eventPackage)) {
            openKinoseson();
            return;
        }

        SearchRequest request = SearchRequest.load(this);
        if (request == null || request.isExpired(REQUEST_LIFETIME_MS)) {
            SearchRequest.clear(this);
            return;
        }
        if (eventPackage == null || !request.packageName.contentEquals(eventPackage)) return;
        handler.removeCallbacksAndMessages(null);
        handler.postDelayed(() -> automate(request), 350);
    }

    private void automate(SearchRequest request) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        if (root == null) return;
        AccessibilityNodeInfo input = findEditable(root);
        if (input != null) {
            Bundle args = new Bundle();
            args.putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, request.query);
            input.performAction(AccessibilityNodeInfo.ACTION_FOCUS);
            if (input.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args)) {
                if ("com.streamflixreborn.streamflix".equals(request.packageName)
                        || "ru.astroapps.hdrezka".equals(request.packageName)
                        || "com.lazycatsoftware.lmd".equals(request.packageName)) {
                    input.performAction(AccessibilityNodeInfo.AccessibilityAction.ACTION_IME_ENTER.getId());
                }
                SearchRequest.clear(this);
            }
            return;
        }
        long now = System.currentTimeMillis();
        if (now - lastSearchClickAt < SEARCH_CLICK_PAUSE_MS) return;
        AccessibilityNodeInfo search = findSearchControl(root);
        if (search == null && "ru.astroapps.hdrezka".equals(request.packageName)) search = findHdrezkaSearchControl(root);
        AccessibilityNodeInfo clickable = clickableAncestor(search);
        if (clickable != null && clickable.performAction(AccessibilityNodeInfo.ACTION_CLICK)) {
            lastSearchClickAt = now;
            handler.postDelayed(() -> automate(request), 700);
        }
    }

    private AccessibilityNodeInfo findEditable(AccessibilityNodeInfo root) {
        return find(root, node -> node.isEditable() || "android.widget.EditText".contentEquals(node.getClassName()));
    }

    private AccessibilityNodeInfo findSearchControl(AccessibilityNodeInfo root) {
        return find(root, node -> {
            String description = normalized(node.getContentDescription());
            String text = normalized(node.getText());
            String viewId = normalized(node.getViewIdResourceName());
            return isSearchLabel(description) || isSearchLabel(text) || isSearchId(viewId);
        });
    }

    /** HDrezka: кнопка поиска — второй безымянный элемент левой панели. */
    private AccessibilityNodeInfo findHdrezkaSearchControl(AccessibilityNodeInfo root) {
        Rect screen = new Rect();
        root.getBoundsInScreen(screen);
        int sidebarRight = Math.max(200, screen.width() / 8);
        List<AccessibilityNodeInfo> sidebar = new ArrayList<>();
        Deque<AccessibilityNodeInfo> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            AccessibilityNodeInfo node = queue.removeFirst();
            Rect bounds = new Rect();
            node.getBoundsInScreen(bounds);
            if (node.isClickable() && node.isCheckable() && bounds.left >= 0
                    && bounds.right <= sidebarRight && bounds.height() > 0) sidebar.add(node);
            for (int i = 0; i < node.getChildCount(); i++) {
                AccessibilityNodeInfo child = node.getChild(i);
                if (child != null) queue.addLast(child);
            }
        }
        sidebar.sort(Comparator.comparingInt(node -> {
            Rect bounds = new Rect();
            node.getBoundsInScreen(bounds);
            return bounds.top;
        }));
        return sidebar.size() > 1 ? sidebar.get(1) : null;
    }

    private boolean isSearchLabel(String value) {
        return value.equals("search") || value.equals("поиск") || value.equals("найти")
            || value.equals("buscar") || value.equals("suche") || value.equals("recherche") || value.equals("cerca");
    }

    private boolean isSearchId(String value) { return value.contains("search") || value.contains("поиск"); }
    private String normalized(CharSequence value) { return value == null ? "" : value.toString().trim().toLowerCase(Locale.ROOT); }

    private AccessibilityNodeInfo clickableAncestor(AccessibilityNodeInfo node) {
        AccessibilityNodeInfo current = node;
        while (current != null) {
            if (current.isClickable()) return current;
            current = current.getParent();
        }
        return null;
    }

    private AccessibilityNodeInfo find(AccessibilityNodeInfo root, NodeMatcher matcher) {
        Deque<AccessibilityNodeInfo> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            AccessibilityNodeInfo node = queue.removeFirst();
            if (matcher.matches(node)) return node;
            for (int i = 0; i < node.getChildCount(); i++) {
                AccessibilityNodeInfo child = node.getChild(i);
                if (child != null) queue.addLast(child);
            }
        }
        return null;
    }

    private void openKinoseson() {
        long now = System.currentTimeMillis();
        if (now - lastKinosesonLaunchAt < 1_500) return;
        lastKinosesonLaunchAt = now;
        Intent launch = getPackageManager().getLaunchIntentForPackage(getPackageName());
        if (launch == null) return;
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        startActivity(launch);
    }

    @Override
    protected boolean onKeyEvent(KeyEvent event) {
        if (event.getKeyCode() != KeyEvent.KEYCODE_F5) return super.onKeyEvent(event);
        if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) openKinoseson();
        return true;
    }

    @Override public void onInterrupt() { handler.removeCallbacksAndMessages(null); }
    private interface NodeMatcher { boolean matches(AccessibilityNodeInfo node); }
}
