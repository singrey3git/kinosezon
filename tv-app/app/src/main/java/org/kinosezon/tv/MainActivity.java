package org.kinosezon.tv;

import android.app.Activity;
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
        web.setBackgroundColor(Color.rgb(15, 18, 22));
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

    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { if (web != null) web.destroy(); super.onDestroy(); }
}
