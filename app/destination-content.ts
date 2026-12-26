import { divisions } from "./home-content";

type Coordinates = [number, number];

type Destination = {
  slug: string;
  name: string;
  location: Coordinates;
  image?: string;
};

export const destinations: readonly Destination[] = [
  { slug: "united-kingdom", name: "United Kingdom", location: [-0.1276, 51.5072], image: "/images/uk.webp" },
  { slug: "canada", name: "Canada", location: [-79.3832, 43.6532], image: "/images/canada.webp" },
  { slug: "europe", name: "Europe", location: [2.3522, 48.8566], image: "/images/europe.webp" },
  { slug: "australia", name: "Australia", location: [151.2093, -33.8688], image: "/images/australia.webp" },
  { slug: "china", name: "China", location: [116.4074, 39.9042], image: "/images/china.svg" },
  { slug: "united-states", name: "United States", location: [-74.006, 40.7128], image: "/images/usa.webp" },
  { slug: "turkey", name: "Turkey", location: [28.9784, 41.0082] },
  { slug: "malaysia", name: "Malaysia", location: [101.6869, 3.139] },
  { slug: "caribbean-states", name: "Caribbean States", location: [-61.75, 17.12] },
  { slug: "azerbaijan", name: "Azerbaijan", location: [49.8671, 40.4093] },
  { slug: "singapore", name: "Singapore", location: [103.8198, 1.3521] },
];

export function destinationServices(name: string) {
  return divisions.filter((division) => division.destinations.some((location) => location === name));
}
