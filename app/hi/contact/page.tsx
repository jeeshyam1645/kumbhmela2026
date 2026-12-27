import { CancellationSummary } from "@/components/CancellationSummary";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GuestReviews } from "@/components/GuestReviews";
import { MapsLink } from "@/components/MapsLink";
import { pageMeta, site, stayLocationCopy } from "@/lib/site";

export const metadata = pageMeta(
  "संपर्क | माघ मेला 2027 टेंट बुकिंग",
  "माघ मेला 2027 के ठहराव के लिए बिना खाते पूछताछ भेजें। सेक्टर 2 में लंबे ठहराव की बुकिंग भर चुकी है, इसलिए नई बुकिंग 1–2 दिन के ठहराव के लिए है। नई कल्पवास बुकिंग सेक्टर 6 और सेक्टर 7 में है। कॉल या व्हाट्सएप +91 99363 99677।",
  "/hi/contact",
);

export default async function HindiContactPage({ searchParams }: { searchParams: Promise<{ tent?: string; puja?: string }> }) {
  const params = await searchParams;
  const note = params.puja ? `मुझे ${params.puja} के बारे में जानना है।` : "";
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-28 pb-16 lg:grid-cols-[1.4fr_0.8fr]">
      <div>
        <h1 className="font-serif text-4xl">संपर्क</h1>
        <p className="mt-3 text-ink/70">लॉग इन की ज़रूरत नहीं। टेंट बताएँ, और तिथियाँ पता हों तो वे भी। टीम 2 घंटे के भीतर कॉल करने का प्रयास करती है।</p>
        <div id="enquiry" className="card mt-6 scroll-mt-28 p-5">
          <EnquiryForm defaultTent={params.tent || ""} defaultNote={note} />
        </div>
      </div>
      <aside className="card h-fit space-y-3 p-5 text-sm">
        <h2 className="font-serif text-2xl">हमसे बात करें</h2>
        <a className="block" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        <a className="block" href={`mailto:${site.email}`}>{site.email}</a>
        <p>प्रयागराज, उत्तर प्रदेश। {stayLocationCopy.reasonHi}</p>
        <MapsLink className="btn-ghost w-full" kind="open" />
        <MapsLink className="inline-block font-semibold text-saffron-dark underline" />
        <CancellationSummary />
        <p className="text-ink/80">सात्विक भोजन, सुरक्षित परिसर, और पुरोहित की व्यवस्था ठहराव का हिस्सा हैं।</p>
      </aside>
      <GuestReviews />
    </div>
  );
}
