"use client";

import { useEffect } from "react";
import { classifyLink, trackEvent } from "@/lib/analytics";

// One delegated listener: tracks order, delivery, phone, email, rewards and
// directions clicks site-wide without wiring every link by hand.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const hit = classifyLink(a.getAttribute("href") || "");
      if (!hit) return;
      const where = a.closest("[data-cta]")?.getAttribute("data-cta") || "unknown";
      trackEvent(hit.name, {
        ...hit.params,
        link_url: a.href,
        link_location: where,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
