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
  description: "Book Magh Mela 2027 tents in Prayagraj. Sector 2 is already fully booked for longer stays, so new Sector 2 bookings are for 1–2 day stays. New Kalpvas bookings are in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam.",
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
