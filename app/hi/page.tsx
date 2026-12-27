import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { listCamps, listPujas } from "@/lib/queries";
import { eventJsonLd, faqJsonLd, lodgingJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "प्रयागराज में माघ मेला 2027 टेंट बुकिंग, संगम के पास",
  "माघ मेला 2027 के टेंट बुक करें। सेक्टर 2 में लंबे ठहराव की बुकिंग भर चुकी है, इसलिए नई बुकिंग 1–2 दिन के ठहराव के लिए है। नई कल्पवास बुकिंग सेक्टर 6 और सेक्टर 7 में है, गंगा जी से 300 मीटर और संगम के समीप।",
  "/hi",
);

export const revalidate = 300;

export default async function HindiHomePage() {
  const [{ camps, live }, pujas] = await Promise.all([listCamps(), listPujas()]);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [lodgingJsonLd(), eventJsonLd(), faqJsonLd("hi")] }} />
      <HomeView camps={camps} live={live} pujas={pujas} />
    </>
  );
}
