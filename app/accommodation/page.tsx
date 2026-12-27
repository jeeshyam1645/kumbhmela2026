import { CampList } from "@/components/CampList";
import { JsonLd } from "@/components/JsonLd";
import { listCamps } from "@/lib/queries";
import { lodgingJsonLd, pageMeta, tentOffers } from "@/lib/site";

export const metadata = pageMeta(
  "Magh Mela 2027 Tents & Camps in Prayagraj | Swiss Cottage, Deluxe, EP",
  "Swiss Cottage, Deluxe Tent, and EP Tent camps for Magh Mela 2027. Sector 2 is for 1–2 day stays. Kalpvas in EP and Swiss Cottage tents is in Sector 6 and Sector 7.",
  "/accommodation",
);

export const revalidate = 300;

export default async function AccommodationPage() {
  const { camps, live } = await listCamps();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-16">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [lodgingJsonLd()] }} />
      <h1 className="font-serif text-4xl text-saffron-dark">Magh Mela 2027 tents and camps in Prayagraj</h1>
      <p className="mt-3 max-w-2xl text-ink/70">Clean, warm tents for Magh Mela 2027. Sector 2, Sangam camp area, is for 1–2 day stays, not full-month Kalpvas. Kalpvas in EP tents and Swiss Cottage tents is in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam. The quote is confirmed on a call.</p>
      <p className="mt-3 text-sm text-ink/80">{tentOffers.map((offer) => offer.name).join(" · ")}</p>
      <div className="mt-8">
        <CampList camps={camps} live={live} />
      </div>
    </div>
  );
}
