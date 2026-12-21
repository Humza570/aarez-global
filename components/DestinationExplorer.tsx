"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import landData from "world-atlas/land-110m.json";

const topology = landData as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land);
const destinations = [
  {
    name: "United Kingdom",
    location: [-0.1276, 51.5072] as [number, number],
    region: "London, United Kingdom",
    image: "/images/uk.webp",
    description:
      "Explore international university courses, research opportunities and possible business pathways in the United Kingdom.",
    topics: ["Study abroad", "Business migration"],
  },
  {
    name: "Canada",
    location: [-79.3832, 43.6532] as [number, number],
    region: "Toronto, Canada",
    image: "/images/canada.webp",
    description:
      "Discuss education, skilled professional mobility and business pathways that may be relevant to your goals in Canada.",
    topics: ["Study abroad", "Skilled migration", "Business migration"],
  },
  {
    name: "Australia",
    location: [151.2093, -33.8688] as [number, number],
    region: "Sydney, Australia",
    image: "/images/australia.webp",
    description:
      "Explore education and potential skilled migration opportunities based on your background, qualifications and current requirements.",
    topics: ["Study abroad", "Skilled migration"],
  },
  {
    name: "United States",
    location: [-74.006, 40.7128] as [number, number],
    region: "New York, United States",
    image: "/images/usa.webp",
    description:
      "Explore university selection, undergraduate and postgraduate study, research options and student visa guidance.",
    topics: ["Study abroad"],
  },
  {
    name: "Europe",
    location: [2.3522, 48.8566] as [number, number],
    region: "Paris, France",
    image: "/images/europe.webp",
    description:
      "Discuss study, business and investment pathways across Europe, subject to the requirements of individual countries.",
    topics: ["Study abroad", "Business migration", "Investment migration"],
  },
];
const graticule = geoGraticule10();

function Globe({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (index: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const position = useRef<[number, number]>([...destinations[0].location]);
  const target = useRef<[number, number]>([...destinations[selected].location]);
  const points = useRef<{ index: number; x: number; y: number }[]>([]);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const requestDraw = useRef<() => void>(() => {});
  useEffect(() => {
    target.current = [...destinations[selected].location];
    requestDraw.current();
  }, [selected]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    let size = 440;
    let visible = false;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const resize = () => {
      size = canvas.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * ratio;
      canvas.height = size * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestDraw.current();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const draw = () => {
      frame = 0;
      const current = position.current;
      const desired = target.current;
      const ease = reducedMotion ? 1 : 0.075;
      const longitudeDelta = ((desired[0] - current[0] + 540) % 360) - 180;
      current[0] += longitudeDelta * ease;
      current[1] += (desired[1] - current[1]) * ease;
      if (
        Math.abs(longitudeDelta) < 0.04 &&
        Math.abs(desired[1] - current[1]) < 0.04
      ) {
        current[0] = desired[0];
        current[1] = desired[1];
      }
      const center = size / 2;
      const radius = size * 0.43;
      const projection = geoOrthographic()
        .translate([center, center])
        .scale(radius)
        .rotate([-current[0], -current[1]])
        .clipAngle(90);
      const path = geoPath(projection, context);
      context.clearRect(0, 0, size, size);
      const ambient = context.createRadialGradient(
        center,
        center,
        radius * 0.4,
        center,
        center,
        radius * 1.15,
      );
      ambient.addColorStop(0, "rgba(40,110,157,0.2)");
      ambient.addColorStop(1, "rgba(40,110,157,0)");
      context.fillStyle = ambient;
      context.fillRect(0, 0, size, size);
      context.beginPath();
      context.arc(center, center, radius, 0, Math.PI * 2);
      const sea = context.createRadialGradient(
        center - radius * 0.38,
        center - radius * 0.45,
        0,
        center + radius * 0.22,
        center + radius * 0.2,
        radius * 1.22,
      );
      sea.addColorStop(0, "#47799d");
      sea.addColorStop(0.48, "#1c547e");
      sea.addColorStop(1, "#081c39");
      context.fillStyle = sea;
      context.fill();
      context.strokeStyle = "#5a88ae";
      context.lineWidth = 1.2;
      context.stroke();
      context.save();
      context.clip();
      context.beginPath();
      path(graticule);
      context.strokeStyle = "rgba(185,219,232,.15)";
      context.lineWidth = 0.75;
      context.stroke();
      context.beginPath();
      path(land);
      context.fillStyle = "#c7b17c";
      context.fill();
      context.strokeStyle = "#d7c59b";
      context.lineWidth = 0.45;
      context.stroke();
      const shade = context.createRadialGradient(
        center - radius * 0.35,
        center - radius * 0.45,
        radius * 0.1,
        center,
        center,
        radius,
      );
      shade.addColorStop(0, "rgba(255,255,255,.04)");
      shade.addColorStop(0.65, "rgba(4,19,38,.06)");
      shade.addColorStop(1, "rgba(2,13,31,.6)");
      context.fillStyle = shade;
      context.fillRect(0, 0, size, size);
      context.restore();
      points.current = [];
      destinations.forEach((destination, index) => {
        if (geoDistance(current, destination.location) >= Math.PI / 2) return;
        const projected = projection(destination.location);
        if (!projected) return;
        const [x, y] = projected;
        points.current.push({ index, x, y });
        context.beginPath();
        context.arc(x, y, 10, 0, Math.PI * 2);
        context.fillStyle = "rgba(255,224,155,.23)";
        context.fill();
        context.beginPath();
        context.arc(x, y, 4.5, 0, Math.PI * 2);
        context.fillStyle = "#ffedb9";
        context.fill();
        context.strokeStyle = "#fff";
        context.lineWidth = 1;
        context.stroke();
      });
      if (
        Math.abs(longitudeDelta) > 0.04 ||
        Math.abs(desired[1] - current[1]) > 0.04
      )
        requestDraw.current();
    };
    requestDraw.current = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    const visibility = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) requestDraw.current();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    visibility.observe(canvas);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      requestDraw.current = () => {};
    };
  }, []);
  return (
    <div className="globe-wrap">
      <div className="globe-orbit" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        aria-label="Interactive globe. Select a destination using the buttons beside the globe or drag to rotate."
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const dx = event.clientX - drag.current.x;
          const dy = event.clientY - drag.current.y;
          if (Math.abs(dx) + Math.abs(dy) > 2) {
            drag.current.moved = true;
            const [lon, lat] = target.current;
            target.current = [
              lon - dx * 0.45,
              Math.max(-75, Math.min(75, lat + dy * 0.45)),
            ];
            requestDraw.current();
          }
          drag.current.x = event.clientX;
          drag.current.y = event.clientY;
        }}
        onPointerUp={(event) => {
          if (drag.current && !drag.current.moved) {
            const rect = event.currentTarget.getBoundingClientRect();
            const point = points.current.find(
              (p) =>
                Math.hypot(
                  p.x - event.clientX + rect.left,
                  p.y - event.clientY + rect.top,
                ) < 16,
            );
            if (point) onSelect(point.index);
          }
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      />
      <p>Drag to rotate · Select a destination to explore</p>
    </div>
  );
}

export default function DestinationExplorer() {
  const [selected, setSelected] = useState(0);
  const destination = destinations[selected];
  return (
    <section
      className="destination-section section"
      id="destinations"
      aria-labelledby="dest-title"
    >
      <div className="shell">
        <div className="section-heading destination-heading">
          <div>
            <div className="eyebrow light">
              <span /> EXPLORE DESTINATIONS
            </div>
            <h2 id="dest-title">
              A global outlook.
              <br />A personal journey.
            </h2>
          </div>
          <p>
            Explore five priority destinations for your education and global
            mobility ambitions. Options depend on your profile and current
            programme requirements.
          </p>
        </div>
        <div className="destination-layout">
          <Globe selected={selected} onSelect={setSelected} />
          <div className="destination-content">
            <div
              className="destination-tabs"
              role="group"
              aria-label="Select a destination"
            >
              {destinations.map((item, index) => (
                <button
                  key={item.name}
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <article className="destination-card" aria-live="polite">
              <div className="destination-photo">
                <Image
                  key={destination.image}
                  src={destination.image}
                  alt={destination.region}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
                <span>{destination.region}</span>
              </div>
              <div className="destination-info">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <div className="destination-topics">
                  {destination.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
                <a className="text-link" href="#consultation">
                  Discuss your destination <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
