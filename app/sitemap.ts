import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "/",
  "/about-us",
  "/accommodation",
  "/accommodation/swiss-cottage",
  "/accommodation/ep-tent",
  "/puja-services",
  "/kumbh-guide",
  "/guides",
  "/guides/magh-mela-2027-dates",
  "/guides/how-to-reach-sangam",
  "/guides/what-to-pack",
  "/guides/kalpvas",
  "/contact",
  "/privacy",
  "/terms",
  "/credits",
  "/hi",
  "/hi/accommodation",
  "/hi/contact",
];

const hindiOf: Record<string, string> = {
  "/": "/hi",
  "/accommodation": "/hi/accommodation",
  "/contact": "/hi/contact",
  "/hi": "/",
  "/hi/accommodation": "/accommodation",
  "/hi/contact": "/contact",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => {
    const url = `${site.url}${path === "/" ? "" : path}`;
    const pair = hindiOf[path];
    return {
      url,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" || path === "/hi" ? 1 : path === "/accommodation" || path === "/hi/accommodation" ? 0.9 : 0.6,
      ...(pair
        ? {
            alternates: {
              languages: {
                en: `${site.url}${path.startsWith("/hi") ? (pair === "/" ? "" : pair) : path === "/" ? "" : path}`,
                hi: `${site.url}${path.startsWith("/hi") ? path : pair}`,
              },
            },
          }
        : {}),
    };
  });
}
