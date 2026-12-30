"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    category: "ALL SERVICES",
    heading: "Beyond Borders.",
    accent: "",
    image: "/images/hero.webp",
    alt: "Two young travellers with luggage walking through a bright airport terminal",
    href: "#services",
  },
  {
    category: "BUSINESS MIGRATION",
    heading: "Think Global.",
    accent: "Business Migration.",
    image: "/images/about.webp",
    alt: "Business advisors in a boardroom meeting",
    href: "/services/business-migration",
  },
  {
    category: "INVESTMENT MIGRATION",
    heading: "Invest",
    accent: "Beyond Borders.",
    image: "/images/slide-investment.webp",
    alt: "International financial district at sunset",
    href: "/services/investment-migration",
  },
  {
    category: "SKILLED IMMIGRATION",
    heading: "Build Your Future",
    accent: "Beyond Borders.",
    image: "/images/slide-skilled.webp",
    alt: "Skilled engineering professionals reviewing plans in an office",
    href: "/services/skilled-immigration",
  },
  {
    category: "STUDY ABROAD & STUDENT VISAS",
    heading: "Your Education.",
    accent: "Your Future. Your World.",
    image: "/images/slide-study.webp",
    alt: "International university students on a British campus",
    href: "/services/study-abroad",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const changeSlide = (next: number) =>
    setIndex((next + slides.length) % slides.length);
  useEffect(() => {
    if (
      paused ||
      hovered ||
      focused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    // the overview slide has the most to read, so it stays longer
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % slides.length),
      index === 0 ? 10000 : 7000,
    );
    return () => window.clearTimeout(timer);
  }, [index, paused, hovered, focused]);
  return (
    <section
      className="hero-carousel"
      aria-label="Aarez Global services carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          changeSlide(index + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          changeSlide(index - 1);
        }
      }}
    >
      <div className="slides">
        {slides.map((slide, i) => (
          <article
            key={slide.category}
            className={`hero-slide ${index === i ? "active" : ""}`}
            aria-hidden={index !== i}
            inert={index !== i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <div className="slide-image">
              <Image unoptimized
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                {...(i === 0 ? { preload: true } : { loading: "lazy" })}
              />
            </div>
            <div className="slide-overlay" />
            <div className="container slide-content">
              {i === 0 ? (
                <div className="overview">
                  <h1>
                    Beyond Borders.
                    <br />
                    Beyond Possibilities.
                  </h1>
                  <p className="overview-lead">
                    Connecting ambitions with global opportunities.
                  </p>
                  <ul className="overview-line">
                    {[
                      ["Business Migration", "/services/business-migration"],
                      ["Investment Migration", "/services/investment-migration"],
                      ["Skilled Immigration", "/services/skilled-immigration"],
                      ["Global Education", "/services/study-abroad"],
                    ].map(([label, href]) => (
                      <li key={href}>
                        <Link href={href}>{label}</Link>
                      </li>
                    ))}
                  </ul>
                  <div className="slide-actions">
                    <a className="button button-gold" href="#consultation">
                      Book a Consultation <ArrowUpRight size={20} />
                    </a>
                    <a className="button button-outline" href="#services">
                      Explore Our Services <ArrowDown size={17} />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="slide-copy">
                  <div className="slide-kicker">
                    <span /> {slide.category}
                  </div>
                  <h2>
                    {slide.heading}
                    <br /> <strong>{slide.accent}</strong>
                  </h2>
                  <div className="slide-actions">
                    <a className="button button-gold" href="#consultation">
                      Book a Consultation <ArrowUpRight size={20} />
                    </a>
                    <Link className="button button-outline" href={slide.href}>
                      Explore this service <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="container slider-controls">
        <div className="slider-arrows">
          <button
            aria-label="Previous slide"
            onClick={() => changeSlide(index - 1)}
          >
            <ArrowLeft size={21} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => changeSlide(index + 1)}
          >
            <ArrowRight size={21} />
          </button>
        </div>
        <div className="slider-dots" aria-label="Select slide">
          {slides.map((slide, i) => (
            <button
              key={slide.category}
              className={index === i ? "active" : ""}
              aria-label={`Slide ${i + 1}: ${slide.category}`}
              aria-pressed={index === i}
              onClick={() => changeSlide(i)}
            />
          ))}
        </div>
        <span className="slider-count" aria-live="polite">
          0{index + 1} <i>/</i> 0{slides.length}
        </span>
        <button
          className="pause-slider"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play carousel" : "Pause carousel"}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
    </section>
  );
}


