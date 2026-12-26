import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import DestinationAtlas from "../../components/DestinationAtlas";
import Swoosh from "../../components/Swoosh";
import { destinations, destinationServices } from "../destination-content";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore the international destinations Aarez Global advises on for study abroad, skilled immigration, business and investment migration.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/destinations" } : undefined,
};

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="service-directory destination-directory">
        <section className="service-masthead atlas-masthead">
          <div className="container service-masthead-grid">
            <div className="atlas-intro">
              <nav className="service-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Destinations</span>
              </nav>
              <h1>Explore Your Global Opportunities</h1>
              <p>We offer consultancy and guidance across multiple international destinations. Explore where you could study, work, start a business or invest.</p>
              <a href="#destination-profiles" className="button button-gold">Browse destinations <ArrowUpRight size={18} /></a>
            </div>
            <DestinationAtlas />
          </div>
        </section>
        <section className="service-directory-section destination-curve destination-curve-dark" id="destination-profiles" aria-labelledby="destination-profiles-title">
          <Swoosh from="night" />
          <div className="container">
            <h2 id="destination-profiles-title">Countries and regions we serve</h2>
            <ul className="destination-directory-grid">
              {destinations.map((item) => (
                <li key={item.slug}>
                  <Link href={`/destinations/${item.slug}`} className="service-directory-card">
                    <div className="destination-tile-art">
                      {item.image ? <Image src={item.image} alt="" fill sizes="(max-width: 600px) 92vw, (max-width: 950px) 46vw, 31vw" unoptimized /> : <Globe2 size={60} strokeWidth={1} aria-hidden="true" />}
                    </div>
                    <div className="service-directory-copy">
                      <h3>{item.name}</h3>
                      <p>{destinationServices(item.name).map((service) => service.title).join(" · ")}</p>
                      <span>View destination <ArrowUpRight size={16} aria-hidden="true" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="container service-action-band">
          <div><h2>Where would you like to go?</h2><p>Discuss your goals and preferred destination with our team.</p></div>
          <Link href="/#consultation" className="button button-gold">Book a Consultation <ArrowUpRight size={18} /></Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
