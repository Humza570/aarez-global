"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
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
    origin: projection(origin)!.map((coordinate) => coordinate.toFixed(3)),
    destination: projection(destination.location)!.map((coordinate) => coordinate.toFixed(3)),
  };
});

export default function DestinationAtlas({ slug }: { slug?: string }) {
  const id = useId();
  const router = useRouter();
  const index = Math.max(0, destinations.findIndex((item) => item.slug === slug));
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
            <select
              id={`${id}-select`}
              value=""
              onChange={(event) => {
                const selected = destinations.find((item) => item.slug === event.target.value);
                if (selected) router.push(`/destinations/${selected.slug}#main-content`);
              }}
            >
              <option value="" disabled>Select a destination</option>
              {destinations.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          </>
        )}
      </figcaption>
    </figure>
  );
}
