package org.kinosezon.tv;

import android.app.Activity;
import android.app.SearchManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import org.json.JSONObject;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

/** «Киносезон» для Google TV: сайт kinosezon.org во весь экран, управление пультом. */
public class MainActivity extends Activity {
    private static final String HOME = "https://kinosezon.org/";
    private static final String HOST = "kinosezon.org";

    private WebView web;
    private long lastBackAt = 0;
    private boolean offline = false;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(236, 238, 241));
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setUseWideViewPort(true);           // сайт сам задаёт ширину макета 1280 px
        s.setLoadWithOverviewMode(true);      // и масштабируется на весь экран
        s.setSupportZoom(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUserAgentString(s.getUserAgentString() + " KinosezonTV/1");

        web.addJavascriptInterface(new Bridge(), "KinosezonTV");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                String h = u.getHost();
                if (h != null && (h.equals(HOST) || h.endsWith("." + HOST))) return false;
                Toast.makeText(MainActivity.this, "Внешние ссылки на телевизоре не открываются", Toast.LENGTH_SHORT).show();
                return true;                   // Кинопоиск и прочие сайты — мимо приложения
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) showOffline();
            }
        });

        setContentView(web);
        if (state != null) web.restoreState(state);
        else web.loadUrl(HOME);
        web.requestFocus(View.FOCUS_DOWN);
    }

    private void showOffline() {
        offline = true;
        String html = "<html><body style='margin:0;background:#0f1216;color:#e7eaee;font-family:sans-serif;"
            + "display:flex;align-items:center;justify-content:center;height:100vh;text-align:center'>"
            + "<div><h1 style='font-size:44px;margin:0 0 16px'>Нет связи с kinosezon.org</h1>"
            + "<p style='font-size:22px;color:#9aa3ae'>Проверьте интернет и нажмите OK на пульте, чтобы попробовать снова.</p></div></body></html>";
        web.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        if (offline && e.getAction() == KeyEvent.ACTION_UP
                && (k == KeyEvent.KEYCODE_DPAD_CENTER || k == KeyEvent.KEYCODE_ENTER)) {
            offline = false;
            web.loadUrl(HOME);
            return true;
        }
        if (k == KeyEvent.KEYCODE_BACK) {
            if (e.getAction() == KeyEvent.ACTION_UP) onRemoteBack();
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    /* «Назад»: сначала сайт (закрыть карточку, выйти из списков), потом история, потом выход по двойному нажатию */
    private void onRemoteBack() {
        if (offline) { finish(); return; }
        web.evaluateJavascript("(window.tvBack && window.tvBack()) ? 'yes' : 'no'", res -> {
            if (res != null && res.contains("yes")) return;
            if (web.canGoBack()) { web.goBack(); return; }
            long now = System.currentTimeMillis();
            if (now - lastBackAt < 2000) { finish(); return; }
            lastBackAt = now;
            Toast.makeText(this, "Нажмите «Назад» ещё раз, чтобы выйти", Toast.LENGTH_SHORT).show();
        });
    }

    /* Мост для сайта: открыть другое приложение на проекторе (Netflix, Prime Video и т. п.).
       Какие адреса пробовать, решает сайт — их можно менять без переустановки приложения. */
    class Bridge {
        @JavascriptInterface
        public boolean installed(String pkg) {
            try { getPackageManager().getPackageInfo(pkg, 0); return true; }
            catch (PackageManager.NameNotFoundException e) { return false; }
        }

        /** {"pkg":..., "action":..., "data":..., "query":...} → "ok" | "no-activity" | "error: …" */
        @JavascriptInterface
        public String open(String json) {
            try {
                JSONObject o = new JSONObject(json);
                Intent i = new Intent(o.optString("action", Intent.ACTION_VIEW));
                String data = o.optString("data", "");
                if (!data.isEmpty()) i.setData(Uri.parse(data));
                String pkg = o.optString("pkg", "");
                if (!pkg.isEmpty()) i.setPackage(pkg);
                String q = o.optString("query", "");
                if (!q.isEmpty()) { i.putExtra(SearchManager.QUERY, q); i.putExtra("query", q); }
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                if (i.resolveActivity(getPackageManager()) == null) return "no-activity";
                startActivity(i);
                return "ok";
            } catch (ActivityNotFoundException e) {
                return "no-activity";
            } catch (Exception e) {
                return "error: " + e.getMessage();
            }
        }

        /** Просто запустить приложение (его главный экран). */
        @JavascriptInterface
        public String launch(String pkg) {
            PackageManager pm = getPackageManager();
            Intent i = pm.getLeanbackLaunchIntentForPackage(pkg);
            if (i == null) i = pm.getLaunchIntentForPackage(pkg);
            if (i == null) return "not-installed";
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            try { startActivity(i); return "ok"; } catch (Exception e) { return "error: " + e.getMessage(); }
        }

        /** Включена ли служба, которая нажимает поиск и вводит название. */
        @JavascriptInterface
        public boolean accessibilityEnabled() {
            String enabled = Settings.Secure.getString(
                getContentResolver(),
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
            );
            if (enabled == null) return false;
            String component = new ComponentName(
                MainActivity.this,
                SearchAccessibilityService.class
            ).flattenToString();
            return enabled.toLowerCase().contains(component.toLowerCase());
        }

        /** Открыть системный экран, где пользователь включает службу «Киносезона». */
        @JavascriptInterface
        public String openAccessibilitySettings() {
            try {
                Intent i = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
                return "ok";
            } catch (Exception e) {
                return "error: " + e.getMessage();
            }
        }

        /** Запомнить запрос, открыть приложение и передать работу Accessibility-службе. */
        @JavascriptInterface
        public String search(String pkg, String query) {
            if (!accessibilityEnabled()) return "accessibility-off";
            if (pkg == null || pkg.isEmpty() || query == null || query.trim().isEmpty()) return "bad-request";
            SearchRequest.save(MainActivity.this, pkg, query.trim());
            String result = launch(pkg);
            if (!"ok".equals(result)) SearchRequest.clear(MainActivity.this);
            return result;
        }
    }

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { if (web != null) web.destroy(); super.onDestroy(); }
}
