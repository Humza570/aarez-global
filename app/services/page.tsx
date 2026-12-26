import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Swoosh from "../../components/Swoosh";
import { divisions } from "../home-content";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Business migration, investment migration, skilled immigration, study abroad and student visas.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/services" } : undefined,
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="services-page">
        <section className="page-banner">
          <Image unoptimized src="/images/slide-investment.webp" alt="" fill sizes="100vw" preload />
          <div className="container">
            <h1>Our Services</h1>
          </div>
        </section>

        <section className="band band-white">
          <Swoosh from="photo" />
          <ul className="container service-index">
            {divisions.map((division) => (
              <li className="who-grid" key={division.id}>
                <div className="who-photo">
                  <Image unoptimized src={division.image} alt={division.alt} fill sizes="(max-width: 800px) 100vw, 48vw" />
                </div>
                <div className="who-copy">
                  <h2>{division.title}</h2>
                  <p className="who-lead">{division.tagline}</p>
                  <a className="button button-blue" href={`/services/${division.slug}`}>
                    View details <ArrowRight size={18} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
