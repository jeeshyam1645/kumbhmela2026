"use client";

import Link from "next/link";
import { localizedHref } from "@/lib/locale";
import { site } from "@/lib/site";
import { MapsLink } from "./MapsLink";
import { StayLocations } from "./StayLocations";
import { useT } from "./Language";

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
      <div className="mt-4 max-w-xl">
        <StayLocations variant="compact" />
      </div>
      <p className="mt-3 inline-flex max-w-full items-center rounded-full border border-line bg-paper px-3 py-1.5 text-sm font-medium text-ink">
        {t("Direct from the camp owner", "सीधे शिविर मालिक से")}
      </p>
      <p className="mt-4 text-sm text-ink/75">
        {t("Hosted by", "मेजबान")} {site.name}
        <span className="text-ink/60"> · {t("Family-run, book direct", "परिवार द्वारा, सीधे बुक करें")}</span>
      </p>
      <MapsLink className="mt-2 inline-block text-sm font-semibold text-saffron-dark underline" />
    </header>
  );
}
