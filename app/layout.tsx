import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { Lora, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { GoogleAds } from "@/components/GoogleAds";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Pwa } from "@/components/Pwa";
import { Providers } from "@/components/Providers";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const serif = Lora({ subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Magh Mela 2027 Tent Booking in Prayagraj near Sangam",
  description: "Book Swiss Cottage, Deluxe, and EP tents for Magh Mela 2027 in Sector 2, Sangam camp area, Prayagraj. 500 m from Sangam, 50 m from Ganga ji, and 300 m from Bade Hanuman ji Mandir.",
  openGraph: {
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Magh Mela Stays – Camps near Sangam, Prayagraj" }],
  },
  twitter: { card: "summary_large_image", images: [site.ogImage] },
  appleWebApp: {
    capable: true,
    title: "Magh Mela Stays",
    statusBarStyle: "default",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#9a4510" },
    { media: "(prefers-color-scheme: dark)", color: "#160f0a" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = (await headers()).get("x-locale") === "hi" ? "hi" : "en";
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>
        <Providers>
          <GoogleAds />
          <Header />
          <main className="min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
          <Pwa />
          <Footer />
          <MobileBar />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
