import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, ChartPie, GraduationCap, IdCard } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { divisions, steps } from "../home-content";

const icons = {
  business: BriefcaseBusiness,
  investment: ChartPie,
  skilled: IdCard,
  study: GraduationCap,
};

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Aarez Global's four consultancy services for business migration, investment migration, skilled immigration, and study abroad.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/services" } : undefined,
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="service-directory">
        <section className="service-masthead">
          <div className="container service-masthead-grid">
            <div>
              <nav aria-label="Breadcrumb" className="service-breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Our Services</span>
              </nav>
              <h1>Guidance for your next move abroad</h1>
              <p>Explore international opportunities for your education, career, business or investment goals with Aarez Global.</p>
              <a className="button button-gold" href="#service-divisions">
                Explore our services <ArrowRight size={18} />
              </a>
            </div>
            <div className="service-masthead-photo">
              <Image src="/images/about.webp" alt="Professionals discussing international opportunities" fill sizes="(max-width: 800px) 92vw, 42vw" unoptimized preload />
            </div>
          </div>
        </section>

        <section className="service-directory-section" id="service-divisions" aria-labelledby="division-title">
          <div className="container">
            <h2 id="division-title">Our four specialist divisions</h2>
            <ul className="service-card-grid">
              {divisions.map((division) => {
                const Icon = icons[division.id];
                return (
                  <li key={division.id}>
                    <Link className="service-directory-card" href={`/services/${division.slug}`}>
                      <div className="service-directory-photo">
                        <Image src={division.image} alt="" fill sizes="(max-width: 700px) 92vw, 45vw" unoptimized />
                      </div>
                      <div className="service-directory-copy">
                        <Icon size={24} aria-hidden="true" />
                        <h3>{division.title}</h3>
                        <p>{division.description}</p>
                        <span>View service <ArrowUpRight size={17} aria-hidden="true" /></span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="service-directory-section service-soft-band" aria-labelledby="service-process-title">
          <div className="container">
            <h2 id="service-process-title">What to expect</h2>
            <ol className="service-process-grid">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="container service-action-band">
          <div>
            <h2>Ready to take the next step?</h2>
            <p>Discuss your goals and preferred destination with our team.</p>
          </div>
          <Link className="button button-gold" href="/#consultation">
            Book a Consultation <ArrowUpRight size={18} />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
