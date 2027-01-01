export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/proxy") {
      const target = url.searchParams.get("url");
      if (!target) return new Response("Missing url parameter", { status: 400 });
      try {
        const targetUrl = new URL(target);
        const resp = await fetch(targetUrl.toString(), {
          headers: { "User-Agent": "Mozilla/5.0 SanadBinBixelBuilder/1.0" }
        });
        const cType = resp.headers.get("content-type") || "text/html; charset=utf-8";
        if (!cType.includes("text/html")) {
          return new Response(resp.body, {
            headers: { "content-type": cType, "access-control-allow-origin": "*" }
          });
        }
        let html = await resp.text();
        const baseTag = `<base href="${targetUrl.origin}/">`;
        html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => `${m}\n${baseTag}`) : `${baseTag}\n${html}`;
        return new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "access-control-allow-origin": "*" }
        });
      } catch (err) {
        return new Response("Proxy Error: " + err.message, { status: 502 });
      }
    }
    return env.ASSETS.fetch(request);
  }
};