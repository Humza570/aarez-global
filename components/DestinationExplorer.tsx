"use client";

import { useEffect, useState } from "react";
import CinematicEarth from "./CinematicEarth";
import Swoosh from "./Swoosh";
import Image from "next/image";
import Link from "next/link";
import { destinations as destinationProfiles } from "../app/destination-content";
const destinations = [
  {
    name: "United Kingdom",
    location: [-0.1276, 51.5072] as [number, number],
    region: "London, United Kingdom",
    image: "/images/uk.webp",
    topics: ["Study abroad", "Business migration", "Investment migration"],
  },
  {
    name: "Canada",
    location: [-79.3832, 43.6532] as [number, number],
    region: "Toronto, Canada",
    image: "/images/canada.webp",
    topics: ["Study abroad", "Skilled immigration", "Business migration", "Investment migration"],
  },
  {
    name: "Europe",
    location: [2.3522, 48.8566] as [number, number],
    region: "Paris, France",
    image: "/images/europe.webp",
    topics: ["Study abroad", "Business migration", "Investment migration"],
  },
  {
    name: "Australia",
    location: [151.2093, -33.8688] as [number, number],
    region: "Sydney, Australia",
    image: "/images/australia.webp",
    topics: ["Study abroad", "Skilled immigration", "Business migration", "Investment migration"],
  },
  {
    name: "China",
    location: [116.4074, 39.9042] as [number, number],
    region: "Beijing, China",
    image: "/images/china.svg",
    topics: ["Study abroad"],
  },
  {
    name: "United States",
    location: [-74.006, 40.7128] as [number, number],
    region: "New York, United States",
    image: "/images/usa.webp",
    topics: ["Study abroad"],
  },
];
export default function DestinationExplorer() {
  const [selected, setSelected] = useState(0);
  const [flight, setFlight] = useState({ index: 0, requestId: 0 });
  const requestFlight = (index: number) =>
    setFlight((current) => ({ index, requestId: current.requestId + 1 }));
  const destination = destinations[selected];
  const profile = destinationProfiles.find((item) => item.name === destination.name);
  useEffect(() => {
    // lets the header menu open a particular destination
    const pick = (event: Event) => {
      const index = destinations.findIndex(
        (item) => item.name === (event as CustomEvent<string>).detail,
      );
      if (index >= 0) requestFlight(index);
    };
    window.addEventListener("aarez:destination", pick);
    const saved = sessionStorage.getItem("aarez:destination");
    if (saved) {
      sessionStorage.removeItem("aarez:destination");
      pick(new CustomEvent("aarez:destination", { detail: saved }));
    }
    return () => window.removeEventListener("aarez:destination", pick);
  }, []);
  return (
    <section
      className="destination-section section"
      id="destinations"
      aria-labelledby="dest-title"
    >
      <Swoosh from="royal" />
      <div className="shell">
        <div className="section-heading destination-heading">
          <div>
            <div className="eyebrow light">
              <span /> COUNTRIES WE SERVE
            </div>
            <h2 id="dest-title">
              Explore Your <span>Global Opportunities</span>
            </h2>
          </div>
          <p>
            We offer consultancy and guidance across multiple international
            destinations.
          </p>
        </div>
        <div className="destination-layout">
          <CinematicEarth
            destinations={destinations}
            selected={flight.index}
            requestId={flight.requestId}
            onSelect={requestFlight}
            onDestinationChange={setSelected}
          />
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
                  onClick={() => requestFlight(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <article className="destination-card" aria-live="polite">
              <div
                className="destination-photo destination-transition"
                key={destination.image}
              >
                <Image
                  unoptimized
                  key={destination.image}
                  src={destination.image}
                  alt={destination.region}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
                <span>{destination.region}</span>
              </div>
              <div
                className="destination-info destination-transition"
                key={destination.name}
              >
                <h3>{destination.name}</h3>
                <div className="destination-topics">
                  {destination.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
                <Link className="text-link" href={profile ? `/destinations/${profile.slug}` : "/destinations"}>
                  View destination profile <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
        <p className="destination-more">
          Study destinations also include Turkey and Malaysia. Business and
          investor immigration also covers Turkey, Malaysia, the Caribbean
          States, Azerbaijan and Singapore.
        </p>
      </div>
    </section>
  );
}
