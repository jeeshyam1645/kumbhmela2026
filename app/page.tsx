import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { listCamps, listPujas } from "@/lib/queries";
import { eventJsonLd, faqJsonLd, lodgingJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Magh Mela 2027 Tent Booking in Prayagraj near Sangam",
  "Book Magh Mela 2027 tents in Prayagraj. Sector 2 is already fully booked for longer stays, so new Sector 2 bookings are for 1–2 day stays. New Kalpvas bookings are in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam.",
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
