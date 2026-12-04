"use client";

import { site } from "@/lib/site";
import { useT } from "./Language";

export function MapsLink({ className = "" }: { className?: string }) {
  const { t } = useT();
  return (
    <a className={className} href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
      {t("Directions on Google Maps", "गूगल मैप्स पर दिशा")}
    </a>
  );
}
