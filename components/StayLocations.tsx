"use client";

import { MapPinned, Waves } from "lucide-react";
import { useT } from "./Language";

export function StayLocations({
  variant = "cards",
  kalpvas = true,
}: {
  variant?: "cards" | "compact";
  kalpvas?: boolean;
}) {
  const { t } = useT();

  if (variant === "compact") {
    return (
      <ul className="space-y-2">
        <li className="rounded-xl bg-soft px-3 py-2 text-sm leading-5 text-ink">
          <p className="font-semibold">{t("Sector 2 · 1–2 day stays", "सेक्टर 2 · 1–2 दिन का ठहराव")}</p>
          <p className="mt-0.5 text-ink/70">{t("Longer stays in Sector 2 are fully booked", "सेक्टर 2 में लंबे ठहराव की बुकिंग भर चुकी है")}</p>
        </li>
        {kalpvas && (
          <li className="rounded-xl bg-soft px-3 py-2 text-sm leading-5 text-ink">
            <p className="font-semibold">{t("Kalpvas · Sector 6 & 7", "कल्पवास · सेक्टर 6 और 7")}</p>
            <p className="mt-0.5 text-ink/70">{t("300 m from Ganga ji · Close to Sangam", "गंगा जी से 300 मीटर · संगम के समीप")}</p>
          </li>
        )}
      </ul>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="font-serif text-3xl">{t("Where you stay", "आप कहाँ ठहरेंगे")}</h2>
      <p className="mt-2 max-w-3xl text-sm text-ink/70">
        {t(
          "If you have already booked a longer stay, that booking is unchanged. The team will confirm your plot when they call.",
          "यदि आपने पहले से लंबा ठहराव बुक किया है, तो आपकी बुकिंग वैसी ही रहेगी। टीम कॉल पर भूखंड की पुष्टि करेगी।",
        )}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <article className="card p-5">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-dark">
            <MapPinned className="h-4 w-4" aria-hidden="true" />
            {t("Sector 2, Sangam camp area", "सेक्टर 2, संगम क्षेत्र")}
          </p>
          <h3 className="mt-3 font-serif text-2xl">{t("Short stays (1–2 days)", "छोटा ठहराव (1–2 दिन)")}</h3>
          <p className="mt-2 text-sm leading-6 text-ink/75">
            {t(
              "Longer stays and full-month Kalpvas in Sector 2 are already fully booked. 1–2 day stays remain open for snan dates and brief visits.",
              "सेक्टर 2 में लंबे ठहराव और पूरे माह के कल्पवास की बुकिंग पहले ही भर चुकी है। स्नान तिथियों और छोटी यात्रा के लिए 1–2 दिन का ठहराव अभी खुला है।",
            )}
          </p>
        </article>
        <article className="card p-5">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-saffron-dark">
            <Waves className="h-4 w-4" aria-hidden="true" />
            {t("Sector 6 & Sector 7", "सेक्टर 6 और सेक्टर 7")}
          </p>
          <h3 className="mt-3 font-serif text-2xl">{t("Full-month Kalpvas", "पूरे माह का कल्पवास")}</h3>
          <p className="mt-2 text-sm leading-6 text-ink/75">
            {t(
              "New full-month Kalpvas bookings are hosted in EP tents and Swiss Cottage tents, 300 m from Ganga ji and close to Sangam, with calm space for a month’s stay.",
              "पूरे माह के कल्पवास की नई बुकिंग ईपी टेंट और स्विस कॉटेज में होती है—गंगा जी से 300 मीटर और संगम के समीप, पूरे महीने के शांत ठहराव के लिए।",
            )}
          </p>
        </article>
      </div>
    </section>
  );
}
