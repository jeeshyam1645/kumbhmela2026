import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SoftImage } from "@/components/SoftImage";
import { StayHeader } from "@/components/StayHeader";
import { swissCottageMedia } from "@/lib/media";
import { pageMeta, site, whatsAppLink } from "@/lib/site";

const image = `${site.url}${swissCottageMedia.image}`;
const description = "Swiss Cottage tent with an attached bathroom for Magh Mela 2027. Sector 2 is for 1–2 day stays. Kalpvas is in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam.";

export const metadata = pageMeta("Swiss Cottage | Magh Mela Stays", description, "/accommodation/swiss-cottage", image);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Offer",
  name: "Swiss Cottage",
  description,
  image: swissCottageMedia.photos.map((photo) => `${site.url}${photo.webp}`),
  url: `${site.url}/accommodation/swiss-cottage`,
  availability: "https://schema.org/LimitedAvailability",
  seller: {
    "@type": "LodgingBusiness",
    name: site.name,
    telephone: site.phone,
    image,
  },
};

export default function SwissCottagePage() {
  return (
    <article className="mx-auto max-w-5xl px-4 pt-28 pb-16">
      <JsonLd data={jsonLd} />
      <StayHeader eyebrow="Tent camp" eyebrowHi="टेंट कैंप" title="Swiss Cottage" titleHi="स्विस कॉटेज" />
      <p className="mt-4 max-w-2xl text-ink/75">A tent for two or three guests, with an attached bathroom. Short stays of 1–2 days are in Sector 2. Kalpvas stays are in Sector 6 and Sector 7, 300 m from Ganga ji and close to Sangam. The quote is confirmed on a call.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {swissCottageMedia.photos.map((photo, index) => (
          <div key={photo.webp} className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-soft ${index === 0 ? "sm:col-span-2" : ""}`}>
            <SoftImage src={photo.webp} fallbackSrc={photo.jpg} alt={photo.alt} className="h-full w-full object-cover object-center" />
          </div>
        ))}
      </div>
      <section className="mt-12">
        <h2 className="font-serif text-3xl">Video tour</h2>
        <p className="mt-2 text-sm text-ink/70">A quiet walk through the Swiss Cottage. There is no audio.</p>
        <video
          className="mt-4 aspect-[478/850] w-full max-w-[420px] rounded-2xl bg-black object-contain"
          controls
          preload="none"
          playsInline
          poster={swissCottageMedia.poster}
        >
          <source src={swissCottageMedia.tour} type="video/mp4" />
        </video>
      </section>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn-primary" href="/contact?tent=Swiss%20Cottage">Send an enquiry</Link>
        <a className="btn-wa" href={whatsAppLink("Namaste, I would like to know about the Swiss Cottage tent for Magh Mela 2027.")}>WhatsApp</a>
      </div>
    </article>
  );
}
