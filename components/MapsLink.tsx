"use client";

import { site } from "@/lib/site";
import { useT } from "./Language";

export function MapsLink({ className = "", kind = "directions" }: { className?: string; kind?: "directions" | "open" }) {
  const { t } = useT();
  const label = kind === "open" ? t("Open in Google Maps", "गूगल मैप्स में खोलें") : t("Get directions", "दिशा प्राप्त करें");
  return (
    <a className={className} href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}
