import { HomeView } from "@/components/HomeView";
import { JsonLd } from "@/components/JsonLd";
import { listCamps, listPujas } from "@/lib/queries";
import { eventJsonLd, faqJsonLd, lodgingJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "प्रयागराज में माघ मेला 2027 टेंट बुकिंग, संगम के पास",
  "माघ मेला 2027 के लिए सेक्टर 2, संगम क्षेत्र, प्रयागराज में स्विस कॉटेज, डीलक्स और ईपी टेंट बुक करें। संगम से 500 मीटर, गंगा जी से 50 मीटर, और बड़े हनुमान जी से 300 मीटर।",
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
