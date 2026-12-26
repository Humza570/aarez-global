"use client";

import { useEffect, useRef, useState } from "react";
import { ClipboardCheck, Files, Handshake, Map, MessageCircle, MessagesSquare } from "lucide-react";
import { steps } from "../app/home-content";
import Swoosh from "./Swoosh";

const journeyIcons = [MessageCircle, MessagesSquare, ClipboardCheck, Map, Files, Handshake];
const route = "M100 78 C167 78 233 36 300 36 S433 70 500 70 S633 99 700 99 S833 47 900 47 S1033 80 1100 80";
const checkpoints = [78, 36, 70, 99, 47, 80];

export default function ClientJourney({ from }: { from: "royal" | "white" }) {
  const panel = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!panel.current || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPlaying(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="client-journey" id="process" aria-labelledby="service-process-title">
      <Swoosh from={from} />
      <div className="container">
        <div ref={panel} className={playing ? "journey-flight is-playing" : "journey-flight"}>
          <div className="center-heading">
            <div className="section-label"><span /> HOW IT WORKS <span /></div>
            <h2 id="service-process-title">Your Journey <span>Starts Here</span></h2>
          </div>
          <div className="journey-flight-track">
            <svg className="journey-flight-route" viewBox="0 0 1200 122" preserveAspectRatio="none" aria-hidden="true">
              <path className="journey-flight-base" d={route} />
              <path className="journey-flight-trace" d={route} pathLength="1" />
              {checkpoints.map((height, index) => {
                const x = 100 + index * 200;
                return (
                  <g key={x}>
                    <path className="journey-flight-stem" d={`M${x} ${height}V122`} />
                    <circle className="journey-flight-checkpoint" cx={x} cy={height} r="4" />
                  </g>
                );
              })}
            </svg>
            <ol className="journey-flight-steps">
              {steps.map((step, index) => {
                const Icon = journeyIcons[index];
                return (
                  <li key={step.title} style={{ animationDelay: `${index * 110}ms` }}>
                    <div className="journey-flight-marker" aria-hidden="true">
                      <Icon size={23} strokeWidth={1.8} />
                      <span>{index + 1}</span>
                    </div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
