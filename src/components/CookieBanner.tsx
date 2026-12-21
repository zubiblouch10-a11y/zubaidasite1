"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "zd-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      // Storage unavailable (e.g. private mode) — don't block the page.
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // Ignore storage errors; just hide the banner for this visit.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="glass-solid fixed bottom-4 left-4 z-40 max-w-[calc(100vw-7.5rem)] rounded-2xl p-4 shadow-lg sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <p className="text-sm leading-relaxed text-text-muted">
        We use local storage to remember your theme and this choice. This site
        does not use analytics or advertising cookies. See our{" "}
        <a
          href="/privacy-policy"
          className="font-medium text-[var(--color-neon-blue)] underline underline-offset-2 hover:brightness-110"
        >
          Privacy Policy
        </a>
        .
      </p>
      <button
        type="button"
        onClick={accept}
        className="mt-3 rounded-full bg-[var(--color-neon-blue)] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Accept
      </button>
    </div>
  );
}
