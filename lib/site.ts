import type { Metadata } from "next";
import { epTentPhotos, swissCottageMedia } from "./media";

export const EP_SHARED_NAME = "EP Tent – Dormitory (Shared, without beds (floor))";
export const EP_FAMILY_NAME = "EP Tent – Family (with beds)";
export const EP_SHARED_NAME_PREVIOUS = "EP Tent – Dormitory (Shared)";
export const EP_FAMILY_NAME_PREVIOUS = "EP Tent – Family";
/** Existing production price on the Dormitory camp row, charged per person. */
export const EP_SHARED_PRICE = 999;

export const site = {
  name: "Magh Mela Stays",
  url: "https://maghmelastays.in",
  phone: "+919936399677",
  phoneDisplay: "+91 99363 99677",
  whatsapp: "919936399677",
  email: "maghmelastays@gmail.com",
  ogImage: "https://maghmelastays.in/og-image.jpg",
  mapsUrl: "https://maps.app.goo.gl/JJhG45QCDnnVF4BZ7",
};

export const tentOffers = [
  { name: "Swiss Cottage", description: "Premium tent with an attached bathroom for 2–3 guests.", price: 0 },
  { name: "Deluxe Tent", description: "Twin-bed tent with a shared bathroom for 2 guests.", price: 0 },
  {
    name: EP_SHARED_NAME,
    description: "The EP tent as a dormitory: a per-person floor stay with a gadda, pillow and blanket, for budget pilgrims and groups.",
    price: EP_SHARED_PRICE,
  },
  {
    name: EP_FAMILY_NAME,
    description: "The same EP tent for one family, with takht beds, pillows and blankets.",
    price: 0,
  },
] as const;

export const tentOptions = [...tentOffers.map((tent) => tent.name), "Not sure yet"];

export const stayLocationCopy = {
  reasonEn:
    "Sector 2, Sangam camp area, is already fully booked for longer stays and full-month Kalpvas, so new bookings in Sector 2 are currently open only for 1–2 day short stays, which suit snan dates and brief visits. New full-month Kalpvas bookings are hosted in EP tents and Swiss Cottage tents in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam. If you have already booked a longer stay, that booking is unchanged, and the team will confirm your plot when they call.",
  reasonHi:
    "सेक्टर 2 में पूरे माह के कल्पवास और लंबे ठहराव की सभी बुकिंग पहले ही भर चुकी हैं, इसलिए अब नई बुकिंग के लिए यहाँ केवल 1–2 दिन के ठहरने की सुविधा उपलब्ध है। पूरे माह के कल्पवास की नई बुकिंग के लिए सेक्टर 6 और सेक्टर 7 में ईपी टेंट और स्विस कॉटेज उपलब्ध हैं—गंगा जी से 300 मीटर और संगम के समीप। यदि आपने पहले से लंबा ठहराव बुक किया है, तो आपकी बुकिंग वैसी ही रहेगी, और टीम कॉल पर भूखंड की पुष्टि करेगी।",
} as const;

export const bathingDates = [
  { date: "2027-01-15", nameEn: "Makar Sankranti", nameHi: "मकर संक्रांति", importance: "high" },
  { date: "2027-01-22", nameEn: "Paush Purnima", nameHi: "पौष पूर्णिमा", importance: "high" },
  { date: "2027-02-06", nameEn: "Mauni Amavasya", nameHi: "मौनी अमावस्या", importance: "highest" },
  { date: "2027-02-11", nameEn: "Basant Panchami", nameHi: "बसंत पंचमी", importance: "high" },
  { date: "2027-02-20", nameEn: "Maghi Purnima", nameHi: "माघी पूर्णिमा", importance: "high" },
  { date: "2027-03-06", nameEn: "Maha Shivaratri", nameHi: "महा शिवरात्रि", importance: "highest" },
] as const;

export const bathingDatesNote = {
  en: "These dates follow the panchang and the Prayagraj Mela Authority schedule announced in the press. Confirm them with the official mela schedule before you travel.",
  hi: "ये तिथियाँ पंचांग और प्रेस में घोषित प्रयागराज मेला प्राधिकरण कार्यक्रम के अनुसार हैं। यात्रा से पहले आधिकारिक मेला कार्यक्रम से पुष्टि करें।",
};

export const guestFaqs = [
  {
    question: "Do I need an account to ask about a stay?",
    questionHi: "क्या ठहराव पूछने के लिए खाता चाहिए?",
    answer: "No. Send the enquiry form with your phone, email, dates, guests, and tent type, or WhatsApp +91 99363 99677.",
    answerHi: "नहीं। अपना फ़ोन, ईमेल, तिथियाँ, अतिथि और टेंट का प्रकार फ़ॉर्म में भेजें, या व्हाट्सएप +91 99363 99677 पर लिखें।",
  },
  {
    question: "Where is the camp?",
    questionHi: "शिविर कहाँ है?",
    answer: stayLocationCopy.reasonEn + " The exact plot is the one allotted by the Mela Adhikari.",
    answerHi: stayLocationCopy.reasonHi + " सटीक भूखंड मेला अधिकारी द्वारा आवंटित स्थान पर होता है।",
  },
  {
    question: "Where are short stays and Kalpvas stays?",
    questionHi: "छोटा ठहराव और कल्पवास कहाँ है?",
    answer: "New 1–2 day stays are in Sector 2, because longer stays and full-month Kalpvas there are already fully booked. New full-month Kalpvas stays in EP tents and Swiss Cottage tents are in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam.",
    answerHi: "नई 1–2 दिन की बुकिंग सेक्टर 2 में है, क्योंकि वहाँ लंबे ठहराव और पूरे माह के कल्पवास की बुकिंग पहले ही भर चुकी है। ईपी टेंट और स्विस कॉटेज में पूरे माह के कल्पवास की नई बुकिंग सेक्टर 6 और सेक्टर 7 में है, गंगा जी से 300 मीटर और संगम के समीप।",
  },
  {
    question: "Which tents can I book?",
    questionHi: "कौन से टेंट बुक हो सकते हैं?",
    answer: "Swiss Cottage with an attached bathroom, Deluxe Tent, and the EP tent either as a shared floor dormitory or for one family with takht beds. The quote is confirmed on the call.",
    answerHi: "अटैच बाथरूम वाला स्विस कॉटेज, डीलक्स टेंट, और ईपी टेंट या तो साझा फर्श शयनगृह के रूप में या एक परिवार के लिए तख्त के साथ। कोटेशन कॉल पर तय होता है।",
  },
  {
    question: "How quickly will someone call?",
    questionHi: "कितनी जल्दी कॉल आएगी?",
    answer: "The camp team aims to call within 2 hours to confirm availability and the quote.",
    answerHi: "शिविर टीम उपलब्धता और कोटेशन की पुष्टि के लिए 2 घंटे के भीतर कॉल करने का प्रयास करती है।",
  },
  {
    question: "What is included with the stay?",
    questionHi: "ठहराव में क्या शामिल है?",
    answer: "Satvik meals, bedding for the January cold, and a guarded compound with staff on site.",
    answerHi: "सात्विक भोजन, जनवरी की ठंड के लिए बिस्तर, और कर्मचारियों के साथ सुरक्षित परिसर।",
  },
];

const hindiPaths = new Set(["/", "/accommodation", "/contact"]);

export function pageMeta(title: string, description: string, path: string, image = site.ogImage): Metadata {
  const full = /Magh Mela|माघ मेला/.test(title) ? title : `${title} | ${site.name}`;
  const url = `${site.url}${path === "/" ? "/" : path}`;
  const base = path === "/hi" ? "/" : path.startsWith("/hi/") ? path.slice(3) : path;
  const englishUrl = `${site.url}${base === "/" ? "/" : base}`;
  const hindiUrl = `${site.url}${base === "/" ? "/hi" : `/hi${base}`}`;
  const languages = hindiPaths.has(base)
    ? { en: englishUrl, hi: hindiUrl, "x-default": englishUrl }
    : undefined;
  return {
    title: full,
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: full,
      description,
      url,
      siteName: site.name,
      type: "website",
      images: [
        image === site.ogImage
          ? { url: image, width: 1200, height: 630, alt: "Magh Mela Stays – Camps near Sangam, Prayagraj" }
          : image,
      ],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}

export function whatsAppLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatPrayagraj(isoDate: string, locale: string, options: Intl.DateTimeFormatOptions) {
  const day = isoDate.slice(0, 10);
  return new Intl.DateTimeFormat(locale, { timeZone: "Asia/Kolkata", ...options }).format(
    new Date(`${day}T00:00:00+05:30`),
  );
}

export function lodgingJsonLd() {
  return {
    "@type": ["LodgingBusiness", "Campground"],
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: site.ogImage,
    description: stayLocationCopy.reasonEn,
    sameAs: [site.mapsUrl],
    hasMap: site.mapsUrl,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.4246,
      longitude: 81.8851,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 2 for new 1–2 day stays; Sector 6 and Sector 7 for new Kalpvas stays",
      addressLocality: "Prayagraj",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    makesOffer: tentOffers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      description: offer.description,
      url:
        offer.name === "Swiss Cottage"
          ? `${site.url}/accommodation/swiss-cottage`
          : offer.name === EP_FAMILY_NAME
            ? `${site.url}/accommodation/ep-tent?option=family`
            : offer.name === EP_SHARED_NAME
              ? `${site.url}/accommodation/ep-tent?option=shared`
              : `${site.url}/accommodation`,
      ...(offer.name === "Swiss Cottage" ? { image: `${site.url}${swissCottageMedia.image}` } : {}),
      ...(offer.name === EP_SHARED_NAME ? { image: `${site.url}${epTentPhotos.sharedExterior.webp}` } : {}),
      ...(offer.name === EP_FAMILY_NAME ? { image: `${site.url}${epTentPhotos.familyExterior.webp}` } : {}),
      availability: "https://schema.org/LimitedAvailability",
    })),
  };
}

export function eventJsonLd() {
  return {
    "@type": "Event",
    name: "Magh Mela 2027",
    startDate: "2027-01-15",
    endDate: "2027-03-06",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: "Triveni Sangam, Prayagraj",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Prayagraj",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    description: "Magh Mela 2027 at the Sangam in Prayagraj, from Makar Sankranti on 15 January through Maha Shivaratri on 6 March.",
    image: [site.ogImage],
    organizer: { "@type": "Organization", name: site.name, url: site.url, telephone: site.phone },
    performer: { "@type": "Organization", name: site.name, url: site.url },
    offers: {
      "@type": "AggregateOffer",
      url: `${site.url}/contact`,
      priceCurrency: "INR",
      lowPrice: EP_SHARED_PRICE,
      availability: "https://schema.org/InStock",
    },
  };
}

export function faqJsonLd(lang: "en" | "hi" = "en") {
  return {
    "@type": "FAQPage",
    mainEntity: guestFaqs.map((faq) => ({
      "@type": "Question",
      name: lang === "hi" ? faq.questionHi : faq.question,
      acceptedAnswer: { "@type": "Answer", text: lang === "hi" ? faq.answerHi : faq.answer },
    })),
  };
}
