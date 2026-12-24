import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Globe2,
  Handshake,
  ArrowUpRight,
  BriefcaseBusiness,
  ClipboardCheck,
  Compass,
  GraduationCap,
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
import Swoosh from "../components/Swoosh";
import HeroCarousel from "../components/HeroCarousel";
import Consultation from "../components/Consultation";
import DestinationExplorer from "../components/DestinationExplorer";
import { divisions, scholarships, mission, coreValues, values, steps, faqs } from "./home-content";

const serviceIcons = [BriefcaseBusiness, Landmark, UsersRound, GraduationCap];
const valueIcons = [Compass, Globe2, UsersRound, ShieldCheck, HeartHandshake, Handshake];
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
        <section className="section about-section" id="about">
          <Swoosh from="photo" />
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
                Aarez Global is an international education, immigration and
                global mobility consultancy dedicated to connecting people with
                opportunities around the world.
              </p>
              <p>
                We offer a diverse range of services, including international
                education, scholarships, skilled migration, business and
                investor immigration and visa assistance.
              </p>
              <p>
                Our approach combines professional guidance, personalised
                attention and a commitment to transparency, integrity and
                service excellence.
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
          <div className="container about-more">
            <div>
              <h3 className="about-subhead">We strive to</h3>
              <ul className="strive-list">
                {mission.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="about-subhead">Our Core Values</h3>
              <div className="values-list">
                {coreValues.map((value) => (
                  <span key={value}>
                    <BadgeCheck size={17} />
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="section offer-section" id="services">
          <Swoosh from="white" />
          <div className="container">
            <div className="section-head">
              <h2>Our Services</h2>
            </div>
            <ul className="offer-grid">
              {divisions.map((division, index) => {
                const Icon = serviceIcons[index];
                return (
                  <li key={division.id}>
                    <a href={`#${division.id}`}>
                      <span className="offer-image">
                        <Image unoptimized src={division.image} alt={division.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                      </span>
                      <span className="offer-body">
                        <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                        <strong>{division.title}</strong>
                        <em>View details <ArrowRight size={16} aria-hidden="true" /></em>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
        <section className="audience-section" aria-labelledby="audience-title">
          <Swoosh from="royal" />
          <div className="container">
            <div className="audience-head">
              <h2 id="audience-title">Who we advise</h2>
            </div>
            <ul className="audience-panels">
              {[
                ["/images/slide-skilled.webp", "Individuals and professionals", "#skilled"],
                ["/images/slide-study.webp", "Students and families", "#study"],
                ["/images/slide-business.webp", "Business owners and entrepreneurs", "#business"],
                ["/images/slide-investment.webp", "Investors", "#investment"],
              ].map(([image, title, href]) => (
                <li key={title}>
                  <a href={href}>
                    <Image unoptimized src={image} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                    <span className="audience-copy">
                      <strong>{title}</strong>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section detail-section" aria-labelledby="detail-title">
          <div className="container">
            <div className="section-head">
              <h2 id="detail-title">Service highlights</h2>
            </div>
            {divisions.map((division) => (
              <article className="detail-row" id={division.id} key={division.id}>
                <div className="detail-intro">
                  <h3>{division.title}</h3>
                  <p className="service-tagline">{division.tagline}</p>
                  <p>{division.description}</p>
                  <a className="button button-blue" href="#consultation" id={`discuss-${division.id}`}>
                    Discuss your options <ArrowRight size={18} />
                  </a>
                </div>
                <div>
                  <ul className="detail-list">
                    {division.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  {division.id === "study" && (
                    <div className="scholarship-block" id="scholarships">
                      <h4>Scholarships: {scholarships.tagline}</h4>
                      <p>{scholarships.description}</p>
                      <h5>Scholarship opportunities</h5>
                      <ul className="detail-list">
                        {scholarships.opportunities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <h5>Our assistance</h5>
                      <ul className="detail-list">
                        {scholarships.assistance.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="why-section section" id="why-us">
          <Swoosh from="white" />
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
        <DestinationExplorer />
        <section className="process-section section" id="process">
          <Swoosh from="royal" />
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
          <Swoosh from="white" />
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
                Whether you are planning to study abroad, explore immigration
                opportunities or invest internationally, Aarez Global is ready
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
                      All visa, immigration and admission decisions are made by
                      the relevant authorities and institutions.
                    </small>
                  </span>
                </div>
              </div>
            </div>
            <Consultation />
          </div>
        </section>
        <section className="section faq-section" id="faq">
          <Swoosh from="royal" />
          <div className="container faq-grid">
            <div className="faq-intro">
              <div className="section-label">
                <span /> FREQUENTLY ASKED QUESTIONS
              </div>
              <h2>
                Have <span>Questions?</span>
              </h2>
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
