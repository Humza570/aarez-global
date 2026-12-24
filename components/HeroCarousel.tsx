"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Landmark,
  Pause,
  Play,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { divisions } from "../app/home-content";

const serviceIcons = [BriefcaseBusiness, Landmark, UsersRound, GraduationCap];

const slides = [
  {
    category: "ALL SERVICES",
    heading: "Connecting people, education and businesses across borders.",
    accent: "",
    body: "",
    detail: "",
    image: "/images/hero.webp",
    alt: "Two young travellers with luggage walking through a bright airport terminal",
    href: "#services",
  },
  {
    category: "BUSINESS MIGRATION",
    heading: "Think Global.",
    accent: "Business Migration.",
    body: "We assist entrepreneurs and business professionals in exploring international business immigration opportunities.",
    detail:
      "Business immigration pathways, entrepreneur programmes, business establishment guidance and international business mobility.",
    image: "/images/about.webp",
    alt: "Business advisors in a boardroom meeting",
    href: "#business",
  },
  {
    category: "INVESTMENT MIGRATION",
    heading: "Invest",
    accent: "Beyond Borders.",
    body: "We assist investors in exploring international investment opportunities, including residency and citizenship by investment, where available.",
    detail:
      "Investor immigration options and investment-based residency options.",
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
      "Professional profile evaluation, points-based immigration guidance and permanent residency pathway guidance.",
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
      "University and college admissions, scholarships and student visa guidance.",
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
    // the overview slide has the most to read, so it stays longer
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % slides.length),
      index === 0 ? 14000 : 8500,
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
                  <p className="overview-tagline">Ambition Knows No Borders.</p>
                  <h1>{slide.heading}</h1>
                  <ul className="overview-services">
                    {divisions.map((division, n) => {
                      const Icon = serviceIcons[n];
                      return (
                        <li key={division.id}>
                          <a href={`#${division.id}`}>
                            <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                            <strong>{division.title}</strong>
                            <span>{division.tagline}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="slide-actions">
                    <a className="button button-gold" href="#consultation">
                      Book a Consultation <ArrowUpRight size={20} />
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
                  <p className="slide-intro">{slide.body}</p>
                  <p className="slide-detail">{slide.detail}</p>
                  <div className="slide-actions">
                    <a className="button button-gold" href="#consultation">
                      Book a Consultation <ArrowUpRight size={20} />
                    </a>
                    <a className="button button-outline" href={slide.href}>
                      Explore this service <ArrowDown size={17} />
                    </a>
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


