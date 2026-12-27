"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, MapPinned, Waves } from "lucide-react";
import type { CampRecord, PujaRecord } from "@/lib/queries";
import { bathingDates, bathingDatesNote, formatPrayagraj, guestFaqs, site, tentOffers, whatsAppLink } from "@/lib/site";
import { cloudinaryUrl, swissCottageMedia } from "@/lib/media";
import { localizedHref } from "@/lib/locale";
import { CampList } from "./CampList";
import { GuestReviews } from "./GuestReviews";
import { MapsLink } from "./MapsLink";
import { useT } from "./Language";

export function HomeView({ camps, live, pujas }: { camps: CampRecord[]; live: boolean; pujas: PujaRecord[] }) {
  const { t, lang } = useT();
  const [heroReady, setHeroReady] = useState(false);
  const nextDate = bathingDates.find((item) => new Date(`${item.date}T00:00:00+05:30`).getTime() >= Date.now()) || bathingDates[0];

  return (
    <div>
      <section className="hero relative flex min-h-[78vh] items-end bg-[#140e09] text-white">
        <Image
          src={swissCottageMedia.image}
          alt={swissCottageMedia.alt}
          fill
          priority
          sizes="100vw"
          onLoad={() => setHeroReady(true)}
          className={`pointer-events-none object-cover object-top transition duration-700 motion-reduce:blur-0 motion-reduce:transition-none ${heroReady ? "opacity-100 blur-0" : "opacity-80 blur-sm"}`}
        />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black via-black/75 to-black/25" />
        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pb-20 pt-32">
          <p className="mb-3 text-sm text-orange-100">{t("Magh Mela 2027 · Prayagraj", "माघ मेला 2027 · प्रयागराज")}</p>
          <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-5xl">{t("Magh Mela 2027 tent booking in Prayagraj", "प्रयागराज में माघ मेला 2027 टेंट बुकिंग")}</h1>
          <p className="mt-3 max-w-3xl font-serif text-2xl text-white/90 md:text-3xl">{t("Your sanctuary at Sangam", "संगम तट पर आपका घर")}</p>
          <p className="mt-4 max-w-xl text-lg text-white/85">{t("Sector 2 is for 1–2 day stays. Kalpvas in EP and Swiss Cottage tents is in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam.", "सेक्टर 2, 1–2 दिन के ठहराव के लिए है। ईपी और स्विस कॉटेज में कल्पवास सेक्टर 6 और सेक्टर 7 में है, गंगा जी से 300 मीटर और संगम के समीप।")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" href={`${localizedHref("/contact", lang)}#enquiry`}>{t("Send enquiry", "पूछताछ भेजें")}</Link>
            <a className="btn-wa" href={whatsAppLink(t("Namaste, I am interested in Magh Mela 2027 accommodation.", "नमस्ते, मुझे माघ मेला 2027 के आवास में रुचि है।"))} target="_blank" rel="noopener noreferrer">{t("Plan on WhatsApp", "व्हाट्सएप पर योजना")}</a>
            <Link className="btn bg-white/15 text-white ring-1 ring-white/40" href="/accommodation/swiss-cottage">{t("See the Swiss Cottage", "स्विस कॉटेज देखें")}</Link>
          </div>
          <ul className="mt-8 grid max-w-3xl grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { icon: MapPinned, en: "Sector 2 · 1–2 day stays", hi: "सेक्टर 2 · 1–2 दिन का ठहराव" },
              { icon: MapPin, en: "Kalpvas: Sector 6 & 7", hi: "कल्पवास: सेक्टर 6 और 7" },
              { icon: Waves, en: "300 m from Ganga ji", hi: "गंगा जी से 300 मीटर" },
              { icon: MapPin, en: "Close to Sangam", hi: "संगम के समीप" },
            ].map((item) => (
              <li key={item.en} className="flex items-center gap-2 rounded-xl bg-black/45 px-3 py-2 text-sm text-white ring-1 ring-white/30 backdrop-blur-md">
                <item.icon className="h-4 w-4 shrink-0 text-orange-100" aria-hidden="true" />
                <span>{t(item.en, item.hi)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {[
          [t("Guarded compound", "सुरक्षित परिसर"), t("Staff on site, day and night", "दिन-रात स्टाफ")],
          [t("Local hosts", "स्थानीय मेजबान"), t("A Prayagraj family", "प्रयागराज का परिवार")],
          [t("Sector 2 and Sector 6 & 7", "सेक्टर 2 और सेक्टर 6 व 7"), t("1–2 day stays in Sector 2. Kalpvas in Sector 6 & 7, 300 m from Ganga ji, close to Sangam.", "सेक्टर 2 में 1–2 दिन का ठहराव। कल्पवास सेक्टर 6 और 7 में, गंगा जी से 300 मीटर, संगम के समीप।")],
        ].map(([title, text]) => (
          <div key={title} className="card p-5">
            <h2 className="font-serif text-xl">{title}</h2>
            <p className="mt-1 text-sm text-ink/70">{text}</p>
          </div>
        ))}
        <p className="md:col-span-3">
          <MapsLink className="text-sm font-semibold text-saffron-dark underline" />
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl">{t("Stays", "आवास")}</h2>
            <p className="mt-2 text-sm text-ink/70">{tentOffers.map((offer) => offer.name).join(" · ")}</p>
          </div>
          <Link href={localizedHref("/accommodation", lang)} className="text-sm font-semibold text-saffron-dark">{t("All tents", "सभी टेंट")}</Link>
        </div>
        <CampList camps={camps} live={live} />
      </section>

      <GuestReviews />

      <section id="stays" className="scroll-mt-28 bg-soft py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-serif text-3xl">{t("Vedic rituals", "वैदिक अनुष्ठान")}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {pujas.slice(0, 3).map((puja) => (
              <div key={puja.id} className="card p-5">
                <h3 className="font-serif text-xl">{lang === "hi" && puja.nameHi ? puja.nameHi : puja.nameEn}</h3>
                <p className="mt-2 text-sm text-ink/70">{lang === "hi" && puja.descriptionHi ? puja.descriptionHi : puja.descriptionEn}</p>
                <Link className="mt-4 inline-block text-sm font-semibold text-saffron-dark" href={`${localizedHref("/contact", lang)}?puja=${encodeURIComponent(puja.nameEn)}`}>{t("Ask about this ritual", "इस अनुष्ठान के बारे में पूछें")}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-serif text-3xl">{t("Bathing dates", "स्नान तिथियाँ")}</h2>
        <p className="mt-2 text-sm text-ink/70">{t("Next:", "अगली:")} {t(nextDate.nameEn, nextDate.nameHi)} · {formatPrayagraj(nextDate.date, lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short" })}</p>
        <p className="mt-2 max-w-3xl text-sm text-ink/70">{t(bathingDatesNote.en, bathingDatesNote.hi)}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-6">
          {bathingDates.map((item) => (
            <div key={item.date} className={`card p-4 text-center ${item.importance === "highest" ? "ring-2 ring-saffron" : ""}`}>
              <p className="font-serif text-3xl text-saffron-dark">{formatPrayagraj(item.date, "en-IN", { day: "numeric" })}</p>
              <p className="text-xs uppercase text-ink/75">{formatPrayagraj(item.date, "en-IN", { month: "short" })}</p>
              <p className="mt-2 text-sm">{t(item.nameEn, item.nameHi)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[url('/textures/stardust.png')] bg-indigo-950 py-16 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[1.4fr_0.8fr]">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl">{t("Vedic guidance", "वैदिक मार्गदर्शन")}</h2>
            <p className="mt-4 text-indigo-100">{t("Acharya Rajendra Mishra meets guests by request. Dakshina is voluntary.", "आचार्य राजेंद्र मिश्र अनुरोध पर अतिथियों से मिलते हैं। दक्षिणा स्वैच्छिक है।")}</p>
            <a className="btn mt-6 bg-yellow-400 text-indigo-950" href={whatsAppLink("Namaste, I would like to meet Acharya Rajendra Mishra ji.")}>{t("Request a time", "समय माँगें")}</a>
          </div>
          <img
            src={cloudinaryUrl("https://res.cloudinary.com/dh7bx2qib/image/upload/v1766414799/WhatsApp_Image_2025-12-21_at_10.57.45_PM_kndk1l.jpg")}
            alt="Acharya Rajendra Mishra"
            className="aspect-[3/4] w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center font-serif text-3xl">{t("Common questions", "आम सवाल")}</h2>
        <div className="mt-8 space-y-6">
          {guestFaqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold">{t(faq.question, faq.questionHi)}</h3>
              <p className="mt-1 text-sm text-ink/70">{t(faq.answer, faq.answerHi)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[url('/textures/cubes.png')] bg-saffron py-16 text-center text-white">
        <h2 className="font-serif text-4xl">{t("Ready to plan the stay?", "प्रवास की योजना बनाएँ?")}</h2>
        <p className="mt-3">{t("Call", "कॉल")} <a className="underline" href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p>
        <Link className="btn mt-6 bg-white text-saffron-dark" href={`${localizedHref("/contact", lang)}#enquiry`}>{t("Send an enquiry", "पूछताछ भेजें")}</Link>
      </section>
    </div>
  );
}
