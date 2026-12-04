export type Locale = "en" | "hi";

/** Pages that have a server-rendered Hindi URL. */
export const hindiRoutes = ["/", "/accommodation", "/contact"] as const;

export function isHindiPath(path: string) {
  return path === "/hi" || path.startsWith("/hi/");
}

export function publicPath(path: string) {
  if (path === "/hi" || path === "/hi/") return "/";
  if (path.startsWith("/hi/")) return path.slice(3) || "/";
  return path;
}

export function hasHindiRoute(path: string) {
  const base = publicPath(path);
  return (hindiRoutes as readonly string[]).includes(base);
}

export function localizedHref(path: string, lang: Locale) {
  const base = publicPath(path);
  if (lang === "en" || !hasHindiRoute(base)) return base;
  return base === "/" ? "/hi" : `/hi${base}`;
}
