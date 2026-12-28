"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Each group reveals its items one after another as it scrolls into view.
   [selector, direction] - direction "up" (default), "left" or "right". */
const groups: [string, string?][] = [
  [".section-head > *"],
  [".offer-grid > li"],
  [".audience-head"],
  [".audience-panels > li"],
  [".about-visual", "left"],
  [".about-content > *", "right"],
  [".center-heading > *"],
  [".detail-intro", "left"],
  [".detail-list > div"],
  [".destination-heading > *"],
  [".destination-layout > :first-child", "left"],
  [".destination-content", "right"],
  [".destination-more"],
  [".why-intro > *", "left"],
  [".value-cards > article"],
  [".consultation-copy > *", "left"],
  [".enquiry-panel", "right"],
  [".contact-office", "right"],
  [".faq-intro > *", "left"],
  [".faq-list > details"],
  [".who-copy > *", "left"],
  [".who-photo", "right"],
  [".charter-row"],
  [".service-directory-section h2"],
  [".service-card-grid > li"],
  [".service-detail-grid > section", "left"],
  [".service-detail-grid > aside", "right"],
  [".service-scholarship-grid > div"],
  [".service-action-band > *"],
  [".service-related-grid > li"],
  [".destination-directory-grid > li"],
  [".destination-editorial-copy", "left"],
  [".destination-editorial-art", "right"],
  [".destination-pathway-grid > li"],
  [".destination-questions > details"],
  [".destination-brief", "right"],
  [".info-copy > :not(.info-guide-list), .info-guide-list > *"],
  [".info-sidebar", "right"],
  [".letter-grid > figure", "left"],
  [".letter-grid > div", "right"],
  [".footer-main > div"],
];

export default function PageTransitions() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        // stagger whatever arrives together, so a row plays left to right
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          const delay = Math.min(order++, 5) * 110;
          element.style.transitionDelay = `${delay}ms`;
          element.classList.add("reveal-in");
          observer.unobserve(element);
          // hand the element back to its own hover styles afterwards
          timers.push(
            window.setTimeout(() => {
              element.classList.remove("reveal", "reveal-in", "reveal-left", "reveal-right");
              element.style.transitionDelay = "";
            }, delay + 900),
          );
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const prepared: Element[] = [];
    for (const [selector, direction] of groups) {
      document.querySelectorAll(selector).forEach((element) => {
        // anything already on screen stays put
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add("reveal");
        if (direction) element.classList.add(`reveal-${direction}`);
        prepared.push(element);
        observer.observe(element);
      });
    }
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
      prepared.forEach((element) => {
        element.classList.remove("reveal", "reveal-in", "reveal-left", "reveal-right");
        (element as HTMLElement).style.transitionDelay = "";
      });
    };
  }, [pathname]);
  return null;
}
