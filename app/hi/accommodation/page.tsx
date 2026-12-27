import { CampList } from "@/components/CampList";
import { JsonLd } from "@/components/JsonLd";
import { listCamps } from "@/lib/queries";
import { lodgingJsonLd, pageMeta, stayLocationCopy, tentOffers } from "@/lib/site";

export const metadata = pageMeta(
  "माघ मेला 2027 टेंट और कैंप, प्रयागराज | स्विस कॉटेज, डीलक्स, ईपी",
  "माघ मेला 2027 के स्विस कॉटेज, डीलक्स और ईपी टेंट। सेक्टर 2 में लंबे ठहराव की बुकिंग भर चुकी है, इसलिए नई बुकिंग 1–2 दिन के ठहराव के लिए है। नई कल्पवास बुकिंग सेक्टर 6 और सेक्टर 7 में है।",
  "/hi/accommodation",
);

export const revalidate = 300;

export default async function HindiAccommodationPage() {
  const { camps, live } = await listCamps();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-16">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [lodgingJsonLd()] }} />
      <h1 className="font-serif text-4xl text-saffron-dark">प्रयागराज में माघ मेला 2027 के टेंट और कैंप</h1>
      <p className="mt-3 max-w-2xl text-ink/70">माघ मेला 2027 के साफ, गर्म टेंट। {stayLocationCopy.reasonHi} कोटेशन कॉल पर तय होता है।</p>
      <p className="mt-3 text-sm text-ink/80">{tentOffers.map((offer) => offer.name).join(" · ")}</p>
      <div className="mt-8">
        <CampList camps={camps} live={live} />
      </div>
    </div>
  );
}
