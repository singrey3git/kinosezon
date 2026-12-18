package org.kinosezon.tv;

import android.accessibilityservice.AccessibilityService;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Locale;

/** Открывает поиск в поддерживаемом TV-приложении и подставляет название фильма. */
public class SearchAccessibilityService extends AccessibilityService {
    private static final long REQUEST_LIFETIME_MS = 20_000;
    private static final long SEARCH_CLICK_PAUSE_MS = 1_500;

    private final Handler handler = new Handler(Looper.getMainLooper());
    private long lastSearchClickAt;

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        SearchRequest request = SearchRequest.load(this);
        if (request == null || request.isExpired(REQUEST_LIFETIME_MS)) {
            SearchRequest.clear(this);
            return;
        }

        CharSequence eventPackage = event.getPackageName();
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
            args.putCharSequence(
                AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE,
                request.query
            );
            input.performAction(AccessibilityNodeInfo.ACTION_FOCUS);
            if (input.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args)) {
                SearchRequest.clear(this);
            }
            return;
        }

        long now = System.currentTimeMillis();
        if (now - lastSearchClickAt < SEARCH_CLICK_PAUSE_MS) return;

        AccessibilityNodeInfo search = findSearchControl(root);
        AccessibilityNodeInfo clickable = clickableAncestor(search);
        if (clickable != null && clickable.performAction(AccessibilityNodeInfo.ACTION_CLICK)) {
            lastSearchClickAt = now;
            handler.postDelayed(() -> automate(request), 700);
        }
    }

    private AccessibilityNodeInfo findEditable(AccessibilityNodeInfo root) {
        return find(root, node -> node.isEditable()
            || "android.widget.EditText".contentEquals(node.getClassName()));
    }

    private AccessibilityNodeInfo findSearchControl(AccessibilityNodeInfo root) {
        return find(root, node -> {
            String description = normalized(node.getContentDescription());
            String text = normalized(node.getText());
            String viewId = normalized(node.getViewIdResourceName());
            return isSearchLabel(description) || isSearchLabel(text) || isSearchId(viewId);
        });
    }

    private boolean isSearchLabel(String value) {
        return value.equals("search")
            || value.equals("поиск")
            || value.equals("найти")
            || value.equals("buscar")
            || value.equals("suche")
            || value.equals("recherche")
            || value.equals("cerca");
    }

    private boolean isSearchId(String value) {
        return value.contains("search") || value.contains("поиск");
    }

    private String normalized(CharSequence value) {
        return value == null ? "" : value.toString().trim().toLowerCase(Locale.ROOT);
    }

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

    @Override
    public void onInterrupt() {
        handler.removeCallbacksAndMessages(null);
    }

    private interface NodeMatcher {
        boolean matches(AccessibilityNodeInfo node);
    }
}
