import indexHtml from "./asset-index.html";
import stylesCss from "./asset-styles.css";
import appJs from "./asset-app.txt";
import canvasJs from "./asset-canvas.txt";
import faviconSvg from "./asset-favicon.svg";

const PRODUCT_REDIRECTS = {
  "/pickup": "https://pickup-ios.pages.dev",
  "/pickup/": "https://pickup-ios.pages.dev",
  "/pickplan": "https://pickplan-ios.pages.dev",
  "/pickplan/": "https://pickplan-ios.pages.dev",
  "/pickbank": "https://pickbank-ios.smartlotus1130.workers.dev",
  "/pickbank/": "https://pickbank-ios.smartlotus1130.workers.dev",
};

const BASE_SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const HTML_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https://pickup-ios.pages.dev https://pickplan-ios.pages.dev https://pickbank-ios.smartlotus1130.workers.dev",
  "media-src 'self' https://pickup-ios.pages.dev https://pickplan-ios.pages.dev https://pickbank-ios.smartlotus1130.workers.dev",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
].join("; ");

const ROBOTS_TXT = `User-agent: *
Allow: /
Sitemap: https://picks.ccwu.cc/sitemap.xml
`;

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://picks.ccwu.cc/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: BASE_SECURITY_HEADERS });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    if (PRODUCT_REDIRECTS[path]) {
      return Response.redirect(PRODUCT_REDIRECTS[path], 302);
    }

    if (path === "/" || path === "/index.html") {
      return new Response(indexHtml, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": HTML_CSP,
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    if (path === "/styles.css") {
      return new Response(stylesCss, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "text/css; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    if (path === "/app.js") {
      return new Response(appJs, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    if (path === "/canvas.js") {
      return new Response(canvasJs, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    if (path === "/favicon.svg") {
      return new Response(faviconSvg, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    if (path === "/robots.txt") {
      return new Response(ROBOTS_TXT, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    if (path === "/sitemap.xml") {
      return new Response(SITEMAP_XML, {
        status: 200,
        headers: {
          ...BASE_SECURITY_HEADERS,
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=86400",
        },
      });
    }

    return new Response("Not Found", {
      status: 404,
      headers: {
        ...BASE_SECURITY_HEADERS,
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  },
};
