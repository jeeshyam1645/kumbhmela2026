"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/gtag";
import { EP_FAMILY_NAME, EP_FAMILY_NAME_PREVIOUS, EP_SHARED_NAME, EP_SHARED_NAME_PREVIOUS, EP_SHARED_PRICE, site, tentOptions, whatsAppLink } from "@/lib/site";
import { useT } from "./Language";
import { useToast } from "./Toast";

function normalizeTent(value: string) {
  if (value === "Dormitory" || value === EP_SHARED_NAME_PREVIOUS) return EP_SHARED_NAME;
  if (value === EP_FAMILY_NAME_PREVIOUS) return EP_FAMILY_NAME;
  return value;
}

export function EnquiryForm({ defaultTent = "", defaultNote = "" }: { defaultTent?: string; defaultNote?: string }) {
  const { t } = useT();
  const router = useRouter();
  const [form, setForm] = useState({
    mobile: "",
    email: "",
    tentType: tentOptions.includes(normalizeTent(defaultTent) as (typeof tentOptions)[number]) ? normalizeTent(defaultTent) : "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    message: defaultNote,
    company: "",
  });
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const toast = useToast();
  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!turnstileKey || document.querySelector("script[src*='turnstile']")) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    document.body.appendChild(script);
  }, [turnstileKey]);

  const message = [
    "Namaste, I would like to enquire about a Magh Mela 2027 stay.",
    `Phone: +91 ${form.mobile}`,
    `Email: ${form.email}`,
    `Tent: ${form.tentType}`,
    `Check-in: ${form.checkIn}`,
    `Check-out: ${form.checkOut}`,
    `Guests: ${form.guests}`,
    form.message ? `Note: ${form.message}` : "",
  ].filter(Boolean).join("\n");

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      const text = t("Please enter a valid email address.", "कृपया सही ईमेल पता लिखें।");
      setError(text);
      toast(text, "err");
      return;
    }
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      const text = t("Check-out must be after check-in.", "चेक-आउट चेक-इन के बाद होना चाहिए।");
      setError(text);
      toast(text, "err");
      return;
    }
    setPending(true);
    const token = (document.querySelector("[name=cf-turnstile-response]") as HTMLInputElement | null)?.value;
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mobile: `+91${form.mobile}`,
        email: form.email.trim(),
        tentType: form.tentType,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guests: Number(form.guests),
        message: form.message,
        company: form.company,
        turnstileToken: token,
      }),
    });
    setPending(false);
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      const text = body.message || t("Could not send. Use WhatsApp.", "नहीं भेजा जा सका। व्हाट्सएप करें।");
      setError(text);
      toast(text, "err");
      return;
    }
    const guests = Number(form.guests);
    const nights = form.checkIn && form.checkOut
      ? Math.round((new Date(`${form.checkOut}T00:00:00+05:30`).getTime() - new Date(`${form.checkIn}T00:00:00+05:30`).getTime()) / 86400000)
      : 0;
    const value = form.tentType === EP_SHARED_NAME && nights >= 1 ? EP_SHARED_PRICE * guests * nights : undefined;
    trackEvent("generate_lead", { tent: form.tentType, guests, currency: "INR", value });
    toast(t("Enquiry sent.", "पूछताछ भेज दी गई।"), "ok");
    router.push("/thank-you");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-sm text-ink/70">{t("No account needed. Send this form or continue on WhatsApp.", "खाते की ज़रूरत नहीं। फ़ॉर्म भेजें या व्हाट्सएप करें।")}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">{t("Mobile", "मोबाइल")}
          <input className="field mt-1" required minLength={10} inputMode="tel" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} placeholder="9876543210" />
        </label>
        <label className="block text-sm">{t("Email", "ईमेल")}
          <input className="field mt-1" type="email" required autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
        </label>
        <label className="block text-sm">{t("Tent", "टेंट")}
          <select className="field mt-1" required value={form.tentType} onChange={(e) => set("tentType", e.target.value)}>
            <option value="">{t("Choose a stay", "ठहराव चुनें")}</option>
            {tentOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-sm">{t("Guests", "अतिथि")}
          <select className="field mt-1" value={form.guests} onChange={(e) => set("guests", e.target.value)}>
            {Array.from({ length: 10 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
          </select>
        </label>
        <label className="block text-sm">{t("Check-in (optional)", "चेक-इन (वैकल्पिक)")}
          <input className="field mt-1" type="date" value={form.checkIn} onChange={(e) => set("checkIn", e.target.value)} />
        </label>
        <label className="block text-sm">{t("Check-out (optional)", "चेक-आउट (वैकल्पिक)")}
          <input className="field mt-1" type="date" value={form.checkOut} onChange={(e) => set("checkOut", e.target.value)} />
        </label>
      </div>
      <label className="block text-sm">{t("Message", "संदेश")}
        <textarea className="field mt-1 min-h-28" value={form.message} onChange={(e) => set("message", e.target.value)} />
      </label>
      <label className="absolute -left-[9999px]" aria-hidden="true">Company
        <input tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => set("company", e.target.value)} />
      </label>
      {turnstileKey ? (
        <div className="cf-turnstile" data-sitekey={turnstileKey} />
      ) : null}
      {error && <p className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button className="btn-primary flex-1" disabled={pending} type="submit">{pending ? t("Sending…", "भेज रहे हैं…") : t("Send enquiry", "पूछताछ भेजें")}</button>
        <a className="btn-wa flex-1" href={whatsAppLink(message)} target="_blank" rel="noopener noreferrer">{t("WhatsApp these details", "ये विवरण व्हाट्सएप करें")}</a>
      </div>
      <p className="text-sm text-ink/75">
        {t("For a quicker resolution, please call us or send a WhatsApp message", "जल्दी समाधान के लिए कृपया हमें कॉल करें या WhatsApp संदेश भेजें")}
        {": "}
        <a className="font-semibold text-saffron-dark underline" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        {" · "}
        <a className="font-semibold text-saffron-dark underline" href={whatsAppLink(t("Namaste, I would like a quicker reply about a Magh Mela 2027 stay.", "नमस्ते, मुझे माघ मेला 2027 के ठहराव पर जल्दी उत्तर चाहिए।"))} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </p>
    </form>
  );
}
