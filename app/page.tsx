import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Globe2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Mail,
  MapPin,
  MessagesSquare,
  Route,
  ShieldCheck,
  Target,
  UsersRound,
} from "lucide-react";
import Header from "../components/Header";
import HeroCarousel from "../components/HeroCarousel";
import Consultation from "../components/Consultation";
import DestinationExplorer from "../components/DestinationExplorer";
import { divisions, values, steps, faqs } from "./home-content";

const serviceIcons = [GraduationCap, UsersRound, BriefcaseBusiness, Building2];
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
const scholarships = [
  "Fully funded scholarships",
  "Partially funded scholarships",
  "Merit-based scholarships",
  "Government scholarships",
  "University-specific scholarships",
  "Research and postgraduate funding",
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
                          "Education & scholarships",
                          "Professional mobility",
                          "Entrepreneur pathways",
                          "Residency & citizenship",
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
        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-image">
                <Image
                  src="/images/about.webp"
                  alt="International business professionals discussing opportunities"
                  fill
                  sizes="(max-width: 800px) 100vw, 48vw"
                />
              </div>
              <div className="about-emblem">
                <Image
                  src="/brand-logo.webp"
                  alt="Aarez Global brand crest"
                  width={140}
                  height={100}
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
                Aarez Global is an international education, immigration and
                global mobility consultancy dedicated to connecting people with
                opportunities around the world.
              </p>
              <p>
                At Aarez Global, we believe that opportunities should have no
                boundaries. We assist individuals, families, students,
                entrepreneurs and corporate organisations in exploring
                international opportunities through professional guidance,
                personalised solutions and comprehensive consultancy services.
              </p>
              <p>
                From educational aspirations to international mobility and
                business expansion, we are committed to making global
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
                international education, scholarships, skilled immigration,
                business migration and investment migration.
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
                      <a href="#consultation" className="service-action">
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
        <section className="scholarship-section">
          <div className="container scholarship-grid">
            <div className="scholarship-visual">
              <Image
                src="/images/slide-study.webp"
                alt="Students on a university campus"
                fill
                sizes="(max-width: 800px) 100vw, 44vw"
              />
              <div className="scholarship-visual-label">
                <GraduationCap size={25} />
                <span>Scholarship Guidance</span>
              </div>
            </div>
            <div className="scholarship-content">
              <div className="section-label">
                <span /> STUDY ABROAD
              </div>
              <h2>
                Making Global Education <span>More Accessible</span>
              </h2>
              <p>
                We guide students in exploring international scholarships and
                funding opportunities that can help make their educational
                ambitions achievable.
              </p>
              <ul className="scholarship-list">
                {scholarships.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                Our assistance includes scholarship identification, eligibility
                assessment, application guidance, documentation assistance and
                personalised scholarship guidance.
              </p>
              <a className="button button-blue" href="#assessment">
                Request Eligibility Assessment <ArrowUpRight size={18} />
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
            <ol className="process-grid">
              {steps.map((step, index) => {
                const Icon = processIcons[index];
                return (
                  <li key={step.title}>
                    <div className="process-icon">
                      <Icon size={26} strokeWidth={1.7} />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
        <section className="consultation-section section" id="consultation">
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
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Image
              src="/brand-logo.webp"
              width={420}
              height={301}
              alt="Aarez Global"
            />
            <p>Your Gateway to Global Opportunities.</p>
            <p>
              Connecting people, education, businesses and opportunities across
              borders.
            </p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#destinations">Countries</a>
            <a href="#faq">FAQs</a>
            <a href="#consultation">Contact Us</a>
          </div>
          <div>
            <h3>Our Services</h3>
            {divisions.map((division) => (
              <a key={division.id} href={`#${division.id}`}>
                {division.title}
              </a>
            ))}
            <a href="#assessment">Eligibility Assessment</a>
          </div>
          <div>
            <h3>Get in Touch</h3>
            <p>Speak to an advisor to discuss your international ambitions.</p>
            <a className="button button-gold" href="#consultation">
              Book a Consultation <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} Aarez Global. All Rights Reserved.
          </p>
          <div>
            <span aria-disabled="true">Privacy Policy</span>
            <span aria-disabled="true">Terms & Conditions</span>
            <span aria-disabled="true">Immigration Disclaimer</span>
          </div>
        </div>
      </footer>
    </>
  );
}
