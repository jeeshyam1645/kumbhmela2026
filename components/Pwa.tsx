"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useT } from "./Language";

const DISMISS_KEY = "magh-mela-install-dismissed";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function standalone() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

function iosSafari() {
  const ua = navigator.userAgent;
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return ios && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
}

export function Pwa() {
  const { t } = useT();
  const pathname = usePathname();
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIos, setShowIos] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    const hadController = !!navigator.serviceWorker.controller;
    const onChange = () => {
      if (!hadController) return;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onChange);
    navigator.serviceWorker.register("/sw.js").catch(() => {});
    return () => navigator.serviceWorker.removeEventListener("controllerchange", onChange);
  }, []);

  useEffect(() => {
    if (standalone() || pathname.startsWith("/admin")) return;
    if (localStorage.getItem(DISMISS_KEY) !== "1" && iosSafari()) setShowIos(true);

    const onPrompt = (event: Event) => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      if (!mobile || standalone()) return;
      event.preventDefault();
      if (localStorage.getItem(DISMISS_KEY) === "1") return;
      setPromptEvent(event as BeforeInstallPromptEvent);
      setShowIos(false);
    };
    const onInstalled = () => {
      setPromptEvent(null);
      setShowIos(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [pathname]);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setPromptEvent(null);
    setShowIos(false);
  }

  async function install() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    setPromptEvent(null);
    if (choice.outcome !== "accepted") dismiss();
  }

  if (pathname.startsWith("/admin") || (!promptEvent && !showIos)) return null;

  return (
    <div className="relative mx-3 mb-3 mt-4 md:hidden" role="region" aria-label={t("Install app", "ऐप इंस्टॉल करें")}>
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-3 py-2 text-ink shadow-lg">
        <img src="/icons/icon-192.png" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
        <p className="min-w-0 flex-1 text-sm leading-snug">
          {promptEvent
            ? t("Install Magh Mela Stays for quick access.", "त्वरित पहुँच के लिए माघ मेला स्टेज़ इंस्टॉल करें।")
            : t("Add to Home Screen from the Share menu.", "शेयर मेनू से होम स्क्रीन पर जोड़ें।")}
        </p>
        {promptEvent ? (
          <button type="button" className="btn-primary shrink-0 px-3" onClick={install}>
            {t("Install", "इंस्टॉल")}
          </button>
        ) : null}
        <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg text-ink/70" onClick={dismiss} aria-label={t("Dismiss", "बंद करें")}>
          ×
        </button>
      </div>
    </div>
  );
}
