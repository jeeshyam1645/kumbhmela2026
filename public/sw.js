/* Static-asset cache only. HTML is network-first and is never stored.
   /api and every non-GET request (form posts) are left to the network. */
const CACHE = "magh-mela-static-v1";
const OFFLINE_URL = "/offline.html";

const PRECACHE = [OFFLINE_URL, "/icons/icon-192.png", "/icons/icon-512.png", "/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

function isApi(url) {
  return url.pathname === "/api" || url.pathname.startsWith("/api/");
}

function isNextData(request) {
  if (request.headers.get("RSC") === "1" || request.headers.get("Next-Router-Prefetch")) return true;
  const accept = request.headers.get("accept") || "";
  return accept.includes("text/x-component");
}

function isHtmlNavigation(request) {
  if (request.mode === "navigate") return true;
  const accept = request.headers.get("accept") || "";
  return accept.includes("text/html");
}

function isStaticAsset(url) {
  const path = url.pathname;
  if (/\.(?:mp4|webm|m4v)$/i.test(path)) return false;
  if (path.startsWith("/_next/static/") || path.startsWith("/_next/image")) return true;
  if (path.startsWith("/icons/") || path.startsWith("/textures/")) return true;
  if (path === "/favicon.ico" || path === "/icon.svg" || path === "/apple-touch-icon.png" || path === "/apple-icon") return true;
  if (path.startsWith("/media/")) return /\.(?:png|jpe?g|webp|gif|svg|ico)$/i.test(path);
  return /\.(?:png|jpe?g|webp|gif|svg|ico|woff2?|css|js)$/i.test(path);
}

async function networkFirstHtml(request) {
  try {
    return await fetch(request);
  } catch {
    const cache = await caches.open(CACHE);
    const offline = await cache.match(OFFLINE_URL);
    if (offline) return offline;
    return new Response("Offline", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirstStatic(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok && response.type === "basic") {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response("", { status: 504 });
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (isApi(url) || url.pathname === "/sw.js" || url.pathname.startsWith("/_vercel/") || isNextData(request)) return;

  if (isHtmlNavigation(request)) {
    event.respondWith(networkFirstHtml(request));
    return;
  }

  if (!isStaticAsset(url)) return;
  event.respondWith(cacheFirstStatic(request));
});
