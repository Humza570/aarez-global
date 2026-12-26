"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import atlas from "world-atlas/land-110m.json";
import type { GeometryObject, Topology } from "topojson-specification";
import { destinations } from "../app/destination-content";

const topology = atlas as unknown as Topology<{ land: GeometryObject }>;
const land = feature(topology, topology.objects.land);
const grid = geoGraticule10();
const origin: [number, number] = [73.0479, 33.6844];
const views = destinations.map((destination) => {
  const interpolate = geoInterpolate(origin, destination.location);
  const [longitude, latitude] = interpolate(0.56);
  const projection = geoOrthographic()
    .translate([230, 230])
    .scale(178)
    .rotate([-longitude, -latitude, -12]);
  const path = geoPath(projection);
  const route = { type: "LineString" as const, coordinates: [origin, destination.location] };
  return {
    land: path(land) ?? "",
    grid: path(grid) ?? "",
    route: path(route) ?? "",
    origin: projection(origin)!,
    destination: projection(destination.location)!,
  };
});

export default function DestinationAtlas({ slug }: { slug?: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const index = slug ? destinations.findIndex((item) => item.slug === slug) : active;
  const destination = destinations[index];
  const view = views[index];

  return (
    <figure className="destination-atlas">
      <svg viewBox="0 0 460 460" role="img" aria-label={`Illustrative route from Pakistan to ${destination.name}`}>
        <defs>
          <radialGradient id={`${id}-ocean`} cx="32%" cy="24%" r="75%">
            <stop stopColor="#213b77" />
            <stop offset="1" stopColor="#080f26" />
          </radialGradient>
          <linearGradient id={`${id}-route`} x2="100%" y2="100%">
            <stop stopColor="#c6a6ff" />
            <stop offset="1" stopColor="#ffd98b" />
          </linearGradient>
        </defs>
        <circle className="atlas-orbit" cx="230" cy="230" r="205" fill="none" stroke="#baa9ff" strokeDasharray="2 9" />
        <circle cx="230" cy="230" r="188" fill="none" stroke="#bda8ff" opacity=".25" />
        <circle cx="230" cy="230" r="178" fill={`url(#${id}-ocean)`} stroke="#9277e5" />
        <g key={destination.slug} className="atlas-view">
          <path d={view.land} fill="#685aa7" stroke="#a597da" strokeWidth=".6" />
          <path d={view.grid} fill="none" stroke="#c5b8ed" strokeWidth=".55" opacity=".28" />
          <path className="atlas-route" pathLength="1" d={view.route} fill="none" stroke={`url(#${id}-route)`} strokeWidth="2.9" strokeLinecap="round" />
          <circle cx={view.origin[0]} cy={view.origin[1]} r="4" fill="#d8c2ff" />
          <circle className="atlas-pulse" cx={view.destination[0]} cy={view.destination[1]} r="10" fill="none" stroke="#ffd98b" />
          <circle cx={view.destination[0]} cy={view.destination[1]} r="5" fill="#ffd98b" />
        </g>
      </svg>
      <figcaption className="atlas-controls">
        {slug ? (
          <span>Pakistan <span aria-hidden="true">→</span> {destination.name}</span>
        ) : (
          <>
            <label htmlFor={`${id}-select`}>Preview a destination</label>
            <div>
              <select id={`${id}-select`} value={active} onChange={(event) => setActive(Number(event.target.value))}>
                {destinations.map((item, i) => <option key={item.slug} value={i}>{item.name}</option>)}
              </select>
              <Link href={`/destinations/${destination.slug}`} aria-label={`View ${destination.name} profile`}>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </figcaption>
    </figure>
  );
}
