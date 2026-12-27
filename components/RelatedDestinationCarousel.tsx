"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

function move(list: HTMLUListElement, direction: number) {
  const first = list.children[0];
  const second = list.children[1];
  if (!first || !second) return;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const end = list.scrollWidth - list.clientWidth;
  if (end < 2) return;

  const left = direction > 0 && list.scrollLeft >= end - 2
    ? 0
    : direction < 0 && list.scrollLeft <= 2
      ? end
      : list.scrollLeft + direction * step;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  list.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
}

export default function RelatedDestinationCarousel({ children }: { children: ReactNode }) {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!preference.matches && track.current) move(track.current, 1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused]);

  return (
    <div
      role="region"
      aria-label="Featured destinations"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <ul id={id} ref={track} className="related-destination-gallery">{children}</ul>
      <div className="related-carousel-controls">
        <button type="button" aria-label="Previous destination" aria-controls={id} onClick={() => track.current && move(track.current, -1)}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-label={playing ? "Pause autoplay" : "Resume autoplay"} aria-controls={id} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Next destination" aria-controls={id} onClick={() => track.current && move(track.current, 1)}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
