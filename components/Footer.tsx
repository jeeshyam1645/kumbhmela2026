"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { MapsLink } from "./MapsLink";
import { useT } from "./Language";

export function Footer() {
  const { t } = useT();
  return (
    <footer className="bg-[#24160f] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[#f6e7d4] md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="font-serif text-xl">{t("Magh Mela 2027", "माघ मेला 2027")}</p>
          <p className="mt-2 text-sm text-orange-100/80">{t("Sector 2, Sangam camp area, Prayagraj.", "सेक्टर 2, संगम क्षेत्र, प्रयागराज।")}</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">{t("Visit", "देखें")}</p>
          <Link className="block text-orange-100/80" href="/accommodation">{t("Stays", "आवास")}</Link>
          <Link className="block text-orange-100/80" href="/puja-services">{t("Rituals", "अनुष्ठान")}</Link>
          <p className="pt-2 font-semibold">{t("Guides", "गाइड")}</p>
          <Link className="block text-orange-100/80" href="/guides/magh-mela-2027-dates">{t("Dates", "तिथियाँ")}</Link>
          <Link className="block text-orange-100/80" href="/guides/how-to-reach-sangam">{t("Reaching Sangam", "संगम कैसे पहुँचें")}</Link>
          <Link className="block text-orange-100/80" href="/guides/what-to-pack">{t("What to pack", "क्या लाएँ")}</Link>
          <Link className="block text-orange-100/80" href="/guides/kalpvas">{t("Kalpvas", "कल्पवास")}</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">{t("Contact", "संपर्क")}</p>
          <a className="block text-orange-100/80" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <a className="block text-orange-100/80" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="text-orange-100/80">{t("Sector 2 · 500 m from Sangam · 50 m from Ganga ji", "सेक्टर 2 · संगम से 500 मीटर · गंगा जी से 50 मीटर")}</p>
          <MapsLink className="inline-block text-orange-100 underline" />
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">{t("Legal", "कानूनी")}</p>
          <Link className="block text-orange-100/80" href="/privacy">{t("Privacy", "गोपनीयता")}</Link>
          <Link className="block text-orange-100/80" href="/terms">{t("Terms", "नियम")}</Link>
          <Link className="block text-orange-100/80" href="/credits">{t("Photo credits", "फ़ोटो श्रेय")}</Link>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-orange-100/60">
        © 2026 Magh Mela Camp. {t("Plot location depends on the Mela Adhikari allotment.", "स्थान मेला अधिकारी के आवंटन पर निर्भर है।")}
      </p>
    </footer>
  );
}
