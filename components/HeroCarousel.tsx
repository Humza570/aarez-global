"use client";

import Image from "next/image";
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
    category: "IMMIGRATION & BUSINESS CONSULTANCY",
    heading: "Global Mobility for",
    accent: "Business and Investors",
    body: "Business migration, investment migration and skilled immigration advisory.",
    detail:
      "For entrepreneurs, investors and professionals planning their next move abroad, with study abroad support for the next generation.",
    image: "/images/slide-business.webp",
    alt: "Two business executives walking through a high-rise office at sunset",
    href: "#services",
  },
  {
    category: "BUSINESS MIGRATION",
    heading: "Think Global.",
    accent: "Business Migration.",
    body: "We assist entrepreneurs and business professionals in exploring international business immigration opportunities.",
    detail:
      "Entrepreneur programmes, business establishment guidance and international business mobility.",
    image: "/images/about.webp",
    alt: "Business advisors in a boardroom meeting",
    href: "#business",
  },
  {
    category: "INVESTMENT MIGRATION",
    heading: "Invest",
    accent: "Beyond Borders.",
    body: "Explore international investment and migration opportunities, including residency and citizenship by investment, where available.",
    detail:
      "Investor programme options, preliminary pathway assessment and documentation assistance.",
    image: "/images/slide-investment.webp",
    alt: "International financial district at sunset",
    href: "#investment",
  },
  {
    category: "SKILLED IMMIGRATION",
    heading: "Build Your Future",
    accent: "Beyond Borders.",
    body: "Explore international career and settlement opportunities through skilled immigration pathways.",
    detail:
      "Professional profile evaluation, eligibility assessment and permanent residency pathway guidance.",
    image: "/images/slide-skilled.webp",
    alt: "Skilled engineering professionals reviewing plans in an office",
    href: "#skilled",
  },
  {
    category: "STUDY ABROAD & STUDENT VISAS",
    heading: "Your Education.",
    accent: "Your Future. Your World.",
    body: "We help students explore international education opportunities and take the next step towards achieving their academic and professional ambitions.",
    detail:
      "University admissions, scholarships and student visas for China, the UK, Canada, Australia, the USA and Europe.",
    image: "/images/slide-study.webp",
    alt: "International university students on a British campus",
    href: "#study",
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
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      8500,
    );
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused]);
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
              <div className="slide-copy">
                <div className="slide-kicker">
                  <span /> {slide.category}
                </div>
                {i === 0 ? (
                  <h1>
                    {slide.heading}
                    <br /> <strong>{slide.accent}</strong>
                  </h1>
                ) : (
                  <h2>
                    {slide.heading}
                    <br /> <strong>{slide.accent}</strong>
                  </h2>
                )}
                <p className="slide-intro">{slide.body}</p>
                {slide.detail && <p className="slide-detail">{slide.detail}</p>}
                <div className="slide-actions">
                  <a className="button button-gold" href="#consultation">
                    Book a Consultation <ArrowUpRight size={20} />
                  </a>
                  <a className="button button-outline" href={slide.href}>
                    {i === 0 ? "Explore Our Services" : "Explore this service"}{" "}
                    <ArrowDown size={17} />
                  </a>
                </div>
              </div>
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


