import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Swoosh from "../../../components/Swoosh";
import { divisions, scholarships } from "../../home-content";

type Props = { params: Promise<{ slug: string }> };

const banners = {
  business: "/images/slide-business.webp",
  investment: "/images/slide-investment.webp",
  skilled: "/images/slide-skilled.webp",
  study: "/images/slide-study.webp",
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) return {};
  return {
    title: division.title,
    description: division.description,
    alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/services/${slug}` } : undefined,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) notFound();

  return (
    <>
      <Header />
      <main id="main-content" className="services-page">
        <section className="page-banner">
          <Image unoptimized src={banners[division.id]} alt="" fill sizes="100vw" preload />
          <div className="container">
            <h1>{division.title}</h1>
            <p>{division.tagline}</p>
          </div>
        </section>

        <section className="band band-white">
          <Swoosh from="photo" />
          <div className="container who-grid">
            <div className="who-copy">
              <p className="who-lead">{division.description}</p>
              <a className="button button-blue" href={`/?service=${division.slug}#consultation`}>
                Book a Consultation <ArrowRight size={18} />
              </a>
            </div>
            <div className="who-photo">
              <Image unoptimized src={division.image} alt={division.alt} fill sizes="(max-width: 800px) 100vw, 48vw" />
            </div>
          </div>
        </section>

        <section className="band band-blue">
          <Swoosh from="white" />
          <div className="container charter">
            <div className="charter-row">
              <h2>Our Services</h2>
              <ul className="strive-list">
                {division.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="charter-row">
              <h2>
                {division.id === "study"
                  ? "Our Study Destinations"
                  : division.id === "skilled"
                    ? "Our Key Destinations"
                    : "Our Destinations"}
              </h2>
              <ul className="value-line">
                {division.destinations.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {division.id === "study" && (
          <section className="band band-white" id="scholarships">
            <Swoosh from="royal" />
            <div className="container charter scholarship-page">
              <div className="charter-row">
                <h2>Scholarships</h2>
                <div>
                  <p>
                    <strong>{scholarships.tagline}.</strong> {scholarships.description}
                  </p>
                </div>
              </div>
              <div className="charter-row">
                <h2>Scholarship Opportunities</h2>
                <ul className="strive-list">
                  {scholarships.opportunities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="charter-row">
                <h2>Our Assistance</h2>
                <ul className="strive-list">
                  {scholarships.assistance.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
