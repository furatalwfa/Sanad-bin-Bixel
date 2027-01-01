export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const target = url.searchParams.get("url");
  if (!target) return new Response("Missing url parameter", { status: 400 });
  try {
    const targetUrl = new URL(target);
    const resp = await fetch(targetUrl.toString(), {
      headers: { "User-Agent": "Mozilla/5.0 MubayyinVisualBuilder/1.0" }
    });
    const cType = resp.headers.get("content-type") || "text/html; charset=utf-8";
    if (!cType.includes("text/html")) {
      return new Response(resp.body, { headers: { "content-type": cType, "access-control-allow-origin": "*" } });
    }
    let html = await resp.text();
    const baseTag = "<base href=\"" + targetUrl.origin + "/\">";
    html = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + "\n" + baseTag) : (baseTag + "\n" + html);
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "access-control-allow-origin": "*" } });
  } catch (err) {
    return new Response("Proxy Error: " + err.message, { status: 502 });
  }
}
