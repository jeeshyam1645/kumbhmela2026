"use client";

import Link from "next/link";
import { Landmark, MapPin, MapPinned, Waves } from "lucide-react";
import { localizedHref } from "@/lib/locale";
import { site } from "@/lib/site";
import { MapsLink } from "./MapsLink";
import { useT } from "./Language";

const chips = [
  { icon: MapPin, en: "500 m from Sangam", hi: "संगम से 500 मीटर" },
  { icon: Waves, en: "50 m from Ganga ji", hi: "गंगा जी से 50 मीटर" },
  { icon: Landmark, en: "300 m from Bade Hanuman ji", hi: "बड़े हनुमान जी से 300 मीटर" },
  { icon: MapPinned, en: "Sector 2, Sangam camp area", hi: "सेक्टर 2, संगम क्षेत्र" },
] as const;

export function StayHeader({
  eyebrow,
  eyebrowHi,
  title,
  titleHi,
}: {
  eyebrow: string;
  eyebrowHi: string;
  title: string;
  titleHi: string;
}) {
  const { t, lang } = useT();
  return (
    <header>
      <Link href={localizedHref("/accommodation", lang)} className="inline-flex min-h-11 items-center text-sm font-semibold text-saffron-dark">
        {t("← All stays", "← सभी आवास")}
      </Link>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-saffron-dark">{t(eyebrow, eyebrowHi)}</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight md:text-5xl">{t(title, titleHi)}</h1>
      <ul className="mt-4 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.en} className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-soft px-3 py-1.5 text-sm text-ink">
            <chip.icon className="h-4 w-4 shrink-0 text-saffron-dark" aria-hidden="true" />
            <span>{t(chip.en, chip.hi)}</span>
          </li>
        ))}
        <li className="inline-flex max-w-full items-center rounded-full border border-line bg-paper px-3 py-1.5 text-sm font-medium text-ink">
          {t("Direct from the camp owner", "सीधे शिविर मालिक से")}
        </li>
      </ul>
      <p className="mt-4 text-sm text-ink/75">
        {t("Hosted by", "मेजबान")} {site.name}
        <span className="text-ink/60"> · {t("Family-run, book direct", "परिवार द्वारा, सीधे बुक करें")}</span>
      </p>
      <MapsLink className="mt-2 inline-block text-sm font-semibold text-saffron-dark underline" />
    </header>
  );
}
