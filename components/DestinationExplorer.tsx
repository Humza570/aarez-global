"use client";

import { useEffect, useState } from "react";
import CinematicEarth from "./CinematicEarth";
import Image from "next/image";
const destinations = [
  {
    name: "United Kingdom",
    location: [-0.1276, 51.5072] as [number, number],
    region: "London, United Kingdom",
    image: "/images/uk.webp",
    description:
      "Explore possible business pathways in the United Kingdom, along with university courses and research opportunities.",
    topics: ["Business migration", "Study abroad"],
  },
  {
    name: "Canada",
    location: [-79.3832, 43.6532] as [number, number],
    region: "Toronto, Canada",
    image: "/images/canada.webp",
    description:
      "Discuss business pathways, skilled professional mobility and education that may be relevant to your goals in Canada.",
    topics: ["Business migration", "Skilled migration", "Study abroad"],
  },
  {
    name: "Europe",
    location: [2.3522, 48.8566] as [number, number],
    region: "Paris, France",
    image: "/images/europe.webp",
    description:
      "Discuss business, investment and study pathways across Europe, subject to the requirements of individual countries.",
    topics: ["Business migration", "Investment migration", "Study abroad"],
  },
  {
    name: "Australia",
    location: [151.2093, -33.8688] as [number, number],
    region: "Sydney, Australia",
    image: "/images/australia.webp",
    description:
      "Explore potential skilled migration and education opportunities based on your background, qualifications and current requirements.",
    topics: ["Skilled migration", "Study abroad"],
  },
  {
    name: "China",
    location: [116.4074, 39.9042] as [number, number],
    region: "Beijing, China",
    image: "/images/china.svg",
    description:
      "One of our major study destinations. Explore university admissions, scholarship options and student visa guidance for China.",
    topics: ["Study abroad"],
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
];
export default function DestinationExplorer() {
  const [selected, setSelected] = useState(0);
  const [flight, setFlight] = useState({ index: 0, requestId: 0 });
  const requestFlight = (index: number) =>
    setFlight((current) => ({ index, requestId: current.requestId + 1 }));
  const destination = destinations[selected];
  useEffect(() => {
    // lets the header menu open a particular destination
    const pick = (event: Event) => {
      const index = destinations.findIndex(
        (item) => item.name === (event as CustomEvent<string>).detail,
      );
      if (index >= 0) requestFlight(index);
    };
    window.addEventListener("aarez:destination", pick);
    return () => window.removeEventListener("aarez:destination", pick);
  }, []);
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
              <span /> COUNTRIES WE SERVE
            </div>
            <h2 id="dest-title">
              Explore Your <span>Global Opportunities</span>
            </h2>
          </div>
          <p>
            We offer consultancy and guidance across multiple international
            destinations. Options depend on your profile and current programme
            requirements.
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
        <p className="destination-more">
          Business and investment enquiries also cover Turkey, Malaysia, the
          Caribbean States, Azerbaijan and Singapore, subject to programme
          availability.
        </p>
      </div>
    </section>
  );
}
