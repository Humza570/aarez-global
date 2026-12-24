import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Globe2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  MessagesSquare,
  Route,
  ShieldCheck,
  Target,
  UsersRound,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroCarousel from "../components/HeroCarousel";
import Consultation from "../components/Consultation";
import DestinationExplorer from "../components/DestinationExplorer";
import { divisions, values, steps, faqs } from "./home-content";

const serviceIcons = [BriefcaseBusiness, Landmark, UsersRound, GraduationCap];
const valueIcons = [
  Compass,
  Globe2,
  UsersRound,
  ShieldCheck,
  HeartHandshake,
  Handshake,
];
const processIcons = [
  MessagesSquare,
  Mail,
  ClipboardCheck,
  Route,
  BriefcaseBusiness,
  HeartHandshake,
];
export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroCarousel />
        <section className="pathways" aria-label="Aarez Global core divisions">
          <div className="container pathways-inner">
            {divisions.map((division, index) => {
              const Icon = serviceIcons[index];
              return (
                <a href={`#${division.id}`} key={division.id}>
                  <span className="pathway-icon">
                    <Icon size={29} strokeWidth={1.6} />
                  </span>
                  <span>
                    <strong>{division.title}</strong>
                    <small>
                      {
                        [
                          "Entrepreneur pathways",
                          "Residency & citizenship",
                          "Professional mobility",
                          "Admissions & student visas",
                        ][index]
                      }
                    </small>
                  </span>
                  <ArrowUpRight size={18} className="pathway-arrow" />
                </a>
              );
            })}
          </div>
        </section>
        <section className="audience-section" aria-labelledby="audience-title">
          <div className="container">
            <div className="audience-head">
              <h2 id="audience-title">Who we advise</h2>
            </div>
            <ul className="audience-panels">
              {[
                ["/images/slide-business.webp", "Entrepreneurs and business owners", "Entrepreneur programmes and establishing a business abroad.", "#business"],
                ["/images/slide-investment.webp", "Investors and families", "Residency and citizenship by investment, where available.", "#investment"],
                ["/images/slide-skilled.webp", "Executives and professionals", "Points-based and permanent residency pathways.", "#skilled"],
              ].map(([image, title, text, href]) => (
                <li key={title}>
                  <a href={href}>
                    <Image unoptimized src={image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
                    <span className="audience-copy">
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </span>
                    <span className="audience-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-image">
                <Image
                  unoptimized
                  src="/images/about.webp"
                  alt="International business professionals discussing opportunities"
                  fill
                  sizes="(max-width: 800px) 100vw, 48vw"
                />
              </div>
              <div className="about-emblem">
                <Image
                  unoptimized
                  src="/aarez-logo.png"
                  alt="Aarez Global"
                  width={140}
                  height={39}
                />
                <span>
                  Connecting people,
                  <br />
                  education and businesses.
                </span>
              </div>
              <div className="about-pattern" aria-hidden="true" />
            </div>
            <div className="about-content">
              <div className="section-label">
                <span /> ABOUT US
              </div>
              <h2>
                Who <span>We Are</span>
              </h2>
              <p className="lead">
                Aarez Global is an immigration, business and global
                mobility consultancy dedicated to connecting people with
                opportunities around the world.
              </p>
              <p>
                At Aarez Global, we believe that opportunities should have no
                boundaries. We assist entrepreneurs, investors,
                professionals, families, students and corporate organisations in exploring
                international opportunities through professional guidance,
                personalised solutions and comprehensive consultancy services.
              </p>
              <p>
                From business expansion and investment to professional mobility
                and education, we are committed to making global
                opportunities more accessible.
              </p>
              <div className="mission-grid">
                <div>
                  <Target size={27} />
                  <h3>Our Mission</h3>
                  <p>
                    To empower our clients with the knowledge, guidance and
                    support needed to pursue their international ambitions.
                  </p>
                </div>
                <div>
                  <Compass size={27} />
                  <h3>Our Vision</h3>
                  <p>
                    To become a trusted international consultancy recognised for
                    connecting individuals, families and businesses with global
                    opportunities through excellence, integrity and professional
                    expertise.
                  </p>
                </div>
              </div>
              <a className="button button-blue" href="#consultation">
                Speak to an Advisor <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section className="section service-section" id="services">
          <div className="container">
            <div className="center-heading">
              <div className="section-label">
                <span /> WHAT WE OFFER <span />
              </div>
              <h2>
                Our <span>Services</span>
              </h2>
              <p>
                Aarez Global provides professional consultancy and guidance in
                business migration, investment
                migration, skilled immigration and study abroad.
              </p>
            </div>
            <div className="service-grid">
              {divisions.map((division, index) => {
                const Icon = serviceIcons[index];
                return (
                  <article
                    key={division.id}
                    className="service-card"
                    id={division.id}
                  >
                    <div className="service-image">
                      <Image
                        unoptimized
                        src={division.image}
                        alt={division.alt}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw"
                      />
                      <div className="service-badge">
                        <Icon size={27} strokeWidth={1.6} />
                      </div>
                    </div>
                    <div className="service-card-body">
                      <h3>{division.title}</h3>
                      <p className="service-tagline">{division.tagline}</p>
                      <p>{division.description}</p>
                      <ul>
                        {division.features.map((feature) => (
                          <li key={feature}>
                            <CheckCircle2 size={15} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <a href="#consultation" className="service-action" id={`discuss-${division.id}`}>
                        Discuss Your Options <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="service-bottom">
              <p>
                Ready to take the next step? Book your consultation with Aarez
                Global today.
              </p>
              <a className="button button-blue" href="#consultation">
                Book a Consultation <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <DestinationExplorer />
        <section className="why-section section" id="why-us">
          <div className="container why-grid">
            <div className="why-intro">
              <div className="section-label">
                <span /> WHY CHOOSE US?
              </div>
              <h2>
                Why Choose <span>Aarez Global?</span>
              </h2>
              <p className="lead">
                Your aspirations deserve the right guidance.
              </p>
              <p>
                Our approach combines professional guidance, personalised
                attention and a commitment to transparency, integrity and
                service excellence.
              </p>
              <div className="values-list">
                {[
                  "Integrity",
                  "Professionalism",
                  "Transparency",
                  "Client Commitment",
                  "Excellence",
                  "Global Perspective",
                ].map((value) => (
                  <span key={value}>
                    <BadgeCheck size={17} />
                    {value}
                  </span>
                ))}
              </div>
              <a className="button button-blue" href="#consultation">
                Book a Consultation <ArrowRight size={18} />
              </a>
            </div>
            <div className="value-cards">
              {values.map((value, index) => {
                const Icon = valueIcons[index];
                return (
                  <article key={value.title}>
                    <span className="value-icon">
                      <Icon size={25} strokeWidth={1.6} />
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="process-section section" id="process">
          <div className="container">
            <div className="center-heading">
              <div className="section-label">
                <span /> HOW IT WORKS <span />
              </div>
              <h2>
                Your Journey <span>Starts Here</span>
              </h2>
            </div>
            <div className="journey-track">
              <div className="journey-rail" aria-hidden="true">
                <span />
              </div>
              <ol className="process-grid">
                {steps.map((step, index) => {
                  const Icon = processIcons[index];
                  return (
                    <li key={step.title}>
                      <div className="journey-step-card">
                        <div className="process-icon">
                          <Icon size={26} strokeWidth={1.7} />
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>
        <section className="consultation-section section" id="consultation">
          <div className="consultation-atmosphere" aria-hidden="true">
            <span />
            <span />
            <span />
            <i />
            <i />
          </div>
          <div className="container consultation-grid">
            <div className="consultation-copy">
              <div className="section-label">
                <span /> CONTACT US
              </div>
              <h2>
                Let's Make Your Global <span>Ambitions a Reality</span>
              </h2>
              <p>
                Whether you are planning to expand a business, invest
                internationally, relocate or study abroad, Aarez Global is ready
                to assist.
              </p>
              <p>
                Get in touch with our team to discuss your requirements and
                explore the possibilities.
              </p>
              <div className="consultation-benefits">
                <div>
                  <ClipboardCheck size={24} />
                  <span>
                    <strong>Preliminary Eligibility Assessment</strong>
                    <small>Share your profile for counsellor review.</small>
                  </span>
                </div>
                <div>
                  <ShieldCheck size={24} />
                  <span>
                    <strong>Responsible guidance</strong>
                    <small>
                      Application decisions remain with relevant authorities and
                      institutions.
                    </small>
                  </span>
                </div>
              </div>
            </div>
            <Consultation />
          </div>
        </section>
        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div className="faq-intro">
              <div className="section-label">
                <span /> FREQUENTLY ASKED QUESTIONS
              </div>
              <h2>
                Have <span>Questions?</span>
              </h2>
              <p>
                Find answers to frequently asked questions about Aarez Global's
                services and getting started.
              </p>
              <a className="button button-blue" href="#consultation">
                Ask Our Team <ArrowRight size={18} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
