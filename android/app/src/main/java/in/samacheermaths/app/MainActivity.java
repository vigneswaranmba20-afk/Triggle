package in.samacheermaths.app;

import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

public class MainActivity extends BridgeActivity {

    @Override
    protected void load() {
        super.load();
        Uri localUrl = Uri.parse(bridge.getLocalUrl());
        bridge.setWebViewClient(new BridgeWebViewClient(bridge) {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (request.isForMainFrame() && localUrl.getScheme().equals(url.getScheme())
                        && localUrl.getAuthority().equals(url.getAuthority()) && !isBundledPage(url.getPath())) {
                    // Legacy paths may be restored directly, before the app's JavaScript runs.
                    String html = "<!doctype html><meta charset=utf-8>"
                            + "<script>const lang = new URLSearchParams(location.search).get('lang');"
                            + "location.replace('/index.html' + (['en', 'ta'].includes(lang) ? '?lang=' + lang : ''));"
                            + "</script>"
                            + "<a href='/index.html'>Samacheer Maths</a>";
                    return new WebResourceResponse("text/html", "UTF-8", 200, "OK",
                            Collections.singletonMap("Cache-Control", "no-store"),
                            new ByteArrayInputStream(html.getBytes(StandardCharsets.UTF_8)));
                }
                return super.shouldInterceptRequest(view, request);
            }
        });
    }

    private static boolean isBundledPage(String path) {
        return path == null || path.isEmpty() || "/".equals(path) || "/index.html".equals(path)
                || "/privacy.html".equals(path) || "/error.html".equals(path);
    }
}
