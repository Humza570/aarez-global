"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { whatsappHref } from "../app/contact";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 280);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function scrollToTop() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <button type="button" className={`back-to-top ${showTop ? "is-visible" : ""}`} onClick={scrollToTop} aria-label="Back to top" aria-hidden={!showTop} tabIndex={showTop ? 0 : -1} title="Back to top">
        <ArrowUp size={21} strokeWidth={2.2} />
      </button>
      <a className="floating-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with Aarez Global on WhatsApp" title="Chat on WhatsApp"><FaWhatsapp size={25}/></a>
    </div>
  );
}
