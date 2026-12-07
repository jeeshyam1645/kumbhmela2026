import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { listCamps, listPujas } from "@/lib/queries";
import { eventJsonLd, faqJsonLd, lodgingJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Magh Mela 2027 Tent Booking in Prayagraj near Sangam",
  "Book Swiss Cottage, Deluxe, and EP tents for Magh Mela 2027 in Sector 2, Sangam camp area, Prayagraj. 500 m from Sangam, 50 m from Ganga ji, and 300 m from Bade Hanuman ji Mandir.",
  "/",
);

export const revalidate = 300;

export default async function HomePage() {
  const [{ camps, live }, pujas] = await Promise.all([listCamps(), listPujas()]);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [lodgingJsonLd(), eventJsonLd(), faqJsonLd()] }} />
      <HomeView camps={camps} live={live} pujas={pujas} />
    </>
  );
}
