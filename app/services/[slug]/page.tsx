import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CircleCheck, MapPin } from "lucide-react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { divisions, scholarships } from "../../home-content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map(({ slug }) => ({ slug }));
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
  const consultation = `/?service=${division.slug}#consultation`;
  const assessment = `/?service=${division.slug}#assessment`;

  return (
    <>
      <Header />
      <main id="main-content" className="service-directory">
        <section className="service-masthead">
          <div className="container service-masthead-grid">
            <div>
              <nav aria-label="Breadcrumb" className="service-breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <Link href="/services">Our Services</Link><span aria-hidden="true">/</span>
                <span aria-current="page">{division.title}</span>
              </nav>
              <h1>{division.title}</h1>
              <p className="service-tagline">{division.tagline}</p>
              <p>{division.description}</p>
              <Link className="button button-gold" href={consultation}>
                Book a Consultation <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="service-masthead-photo">
              <Image src={division.image} alt={division.alt} fill sizes="(max-width: 800px) 92vw, 42vw" unoptimized preload />
            </div>
          </div>
        </section>

        <div className="container service-detail-grid">
          <section id={division.id === "study" ? "study-services" : undefined} aria-labelledby="service-support-title">
            <h2 id="service-support-title">How we can help</h2>
            <ul className="service-feature-list">
              {division.features.map((feature) => (
                <li key={feature}><CircleCheck size={19} aria-hidden="true" />{feature}</li>
              ))}
            </ul>
          </section>
          <aside className="service-destinations" aria-labelledby="service-destinations-title">
            <h2 id="service-destinations-title">
              <MapPin size={23} aria-hidden="true" /> Destinations to discuss
            </h2>
            <ul>
              {division.destinations.map((name) => <li key={name}>{name}</li>)}
            </ul>
            <p>{division.id === "business" || division.id === "investment"
              ? "We can discuss these markets at your consultation. Programme availability is confirmed for each enquiry."
              : "Options depend on your profile and current programme requirements."}</p>
            <Link className="service-text-link" href={assessment}>
              Request an Eligibility Assessment <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>

        {division.id === "study" && (
          <section className="service-directory-section service-soft-band" id="scholarships" aria-labelledby="scholarship-title">
            <div className="container">
              <h2 id="scholarship-title">Scholarship guidance</h2>
              <p className="service-section-intro">{scholarships.description}</p>
              <div className="service-scholarship-grid">
                <div>
                  <h3>Funding opportunities</h3>
                  <ul className="service-feature-list">
                    {scholarships.opportunities.map((item) => (
                      <li key={item}><CircleCheck size={18} aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Our assistance</h3>
                  <ul className="service-feature-list">
                    {scholarships.assistance.map((item) => (
                      <li key={item}><CircleCheck size={18} aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="container service-action-band">
          <div>
            <h2>Discuss your eligibility</h2>
            <p>Share your objectives and background for a preliminary review with our team.</p>
          </div>
          <Link className="button button-gold" href={assessment}>
            Request an Assessment <ArrowUpRight size={18} />
          </Link>
        </section>

        <section className="service-directory-section service-soft-band" aria-labelledby="related-services-title">
          <div className="container">
            <h2 id="related-services-title">Explore other services</h2>
            <ul className="service-related-grid">
              {divisions.filter((item) => item.slug !== slug).map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>
                    {item.title} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
