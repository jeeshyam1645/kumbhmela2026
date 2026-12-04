"use client";

import { guestReviews } from "@/lib/reviews";
import { useT } from "./Language";

export function GuestReviews() {
  const { t } = useT();
  if (guestReviews.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="font-serif text-3xl">{t("Guest reviews", "अतिथि समीक्षा")}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {guestReviews.map((review) => (
          <figure key={`${review.name}-${review.stay}`} className="card p-5">
            <blockquote className="text-sm text-ink/80">{t(review.text, review.textHi || review.text)}</blockquote>
            <figcaption className="mt-3 text-sm font-semibold">
              {review.name}
              <span className="mt-0.5 block font-normal text-ink/60">{review.stay}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
