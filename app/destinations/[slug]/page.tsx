import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowDown, Check, ChevronDown, Compass, MapPin } from "lucide-react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import DestinationAtlas from "../../../components/DestinationAtlas";
import RelatedDestinationCarousel from "../../../components/RelatedDestinationCarousel";
import Swoosh from "../../../components/Swoosh";
import { destinations, destinationServices } from "../../destination-content";
import { destinationGuides } from "../../destination-guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = destinations.find((destination) => destination.slug === slug);
  if (!item) return {};
  return {
    title: item.name,
    description: `Explore Aarez Global's guidance for ${item.name}, including the pathways you can discuss with our team.`,
    alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/destinations/${slug}` } : undefined,
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const item = destinations.find((destination) => destination.slug === slug);
  if (!item) notFound();
  const services = destinationServices(item.name);
  const guide = destinationGuides[slug];
  const alternatives = destinations.filter((destination) => destination.slug !== slug);
  const [longitude, latitude] = item.location;
  const enquiry = `/?destination=${encodeURIComponent(slug)}`;

  return (
    <>
      <Header />
      <main id="main-content" className="service-directory destination-directory">
        <section className="service-masthead atlas-masthead">
          <div className="container service-masthead-grid">
            <div className="atlas-intro">
              <nav className="service-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/destinations">Destinations</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{item.name}</span>
              </nav>
              <h1>{item.name}</h1>
              <p>Explore the pathways you can discuss with Aarez Global. Our team can help you understand how your goals and profile fit your preferred destination.</p>
              <Link href={`${enquiry}#consultation`} className="button button-gold">Book a Consultation <ArrowUpRight size={18} /></Link>
            </div>
            <DestinationAtlas slug={slug} />
          </div>
        </section>
        <nav className="destination-chapters destination-curve destination-curve-dark" aria-label="On this page">
          <Swoosh from="night" />
          <div className="container">
            <a href="#destination-overview">Overview</a>
            <a href="#destination-pathways">Pathways</a>
            <a href="#destination-planning">Plan your move</a>
            <a href="#other-destinations">Other destinations</a>
          </div>
        </nav>

        <section id="destination-overview" className="service-directory-section" aria-labelledby="destination-overview-title">
          <div className="container destination-editorial">
            <div className="destination-editorial-copy">
              <div className="destination-kicker"><Compass size={17} aria-hidden="true" /> Destination overview</div>
              <h2 id="destination-overview-title">{guide.headline}</h2>
              <p>{guide.overview}</p>
              <a href="#destination-pathways" className="service-text-link">See how we can help <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <figure className="destination-editorial-art">
              {item.image ? (
                <Image src={item.image} alt="" fill sizes="(max-width: 800px) 92vw, 48vw" unoptimized />
              ) : (
                <div className="destination-coordinate-art" aria-hidden="true">
                  <MapPin size={62} strokeWidth={1} />
                </div>
              )}
              <figcaption>
                <MapPin size={17} aria-hidden="true" />
                <span>{item.name}</span>
                <span className="destination-coordinate">{Math.abs(latitude).toFixed(1)}°{latitude < 0 ? "S" : "N"} / {Math.abs(longitude).toFixed(1)}°{longitude < 0 ? "W" : "E"}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="destination-pathways" className="service-directory-section destination-blue-band destination-curve" aria-labelledby="destination-pathways-title">
          <Swoosh from="white" />
          <div className="container">
            <h2 id="destination-pathways-title">Pathways to discuss</h2>
            <p className="service-section-intro">Explore the services relevant to {item.name}. Your options depend on your profile and current programme requirements.</p>
            <ul className="destination-pathway-grid destination-pathway-cards">
              {services.map((service) => (
                <li key={service.id}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="destination-pathway-checklist">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
                    ))}
                  </ul>
                  <Link className="service-text-link" href={`/services/${service.slug}`}>View service <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="destination-planning" className="service-directory-section destination-curve destination-curve-blue" aria-labelledby="destination-planning-title">
          <Swoosh from="white" />
          <div className="container destination-planning">
            <div>
              <div className="destination-kicker">Before your consultation</div>
              <h2 id="destination-planning-title">Plan your next step</h2>
              <div className="destination-questions">
                {guide.decisions.map((decision) => (
                  <details key={decision.title}>
                    <summary>{decision.title}<ChevronDown size={19} aria-hidden="true" /></summary>
                    <p>{decision.description}</p>
                  </details>
                ))}
              </div>
            </div>
            <aside className="destination-brief">
              <Compass size={26} aria-hidden="true" />
              <h3>What to bring</h3>
              <p>{guide.bring}</p>
              <Link className="button button-outline" href={`${enquiry}#consultation`}>Speak to our team <ArrowUpRight size={17} /></Link>
            </aside>
          </div>
        </section>
        <section className="container service-action-band">
          <div><h2>Discuss your eligibility</h2><p>Share your background and goals for a preliminary review.</p></div>
          <Link className="button button-gold" href={`${enquiry}#assessment`}>Request an Assessment <ArrowUpRight size={18} /></Link>
        </section>
        <section id="other-destinations" className="service-directory-section destination-blue-band destination-curve related-destinations" aria-labelledby="more-destinations-title">
          <Swoosh from="white" />
          <div className="container">
            <div className="related-destinations-heading">
              <h2 id="more-destinations-title">Explore other destinations</h2>
              <Link href="/destinations" className="button button-outline">View all destinations <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <RelatedDestinationCarousel key={slug}>
              {alternatives.map(({ slug: destinationSlug, name, image }) => (
                <li key={destinationSlug}>
                  <Link href={`/destinations/${destinationSlug}`}>
                    {image ? (
                      <Image src={image} alt="" fill sizes="(max-width: 620px) 92vw, (max-width: 900px) 46vw, 31vw" unoptimized />
                    ) : (
                      <span className="related-destination-map" aria-hidden="true"><MapPin size={52} strokeWidth={1.25} /></span>
                    )}
                    <span className="related-destination-caption">
                      <span>{name}</span>
                      <span className="related-destination-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </RelatedDestinationCarousel>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
