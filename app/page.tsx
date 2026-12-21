import Image from "next/image";
import Header from "../components/Header";
import Consultation from "../components/Consultation";
import DestinationExplorer from "../components/DestinationExplorer";

const services = [
  {
    title: "Study Abroad & Student Visas",
    image: "/images/study.webp",
    alt: "International students walking through a university campus",
    text: "Make informed choices about your education and prepare for the next stage of your academic journey.",
    features: [
      "University & course selection",
      "Scholarships & admissions",
      "Student visa guidance",
    ],
    id: "study",
  },
  {
    title: "Skilled Immigration",
    image: "/images/skilled.webp",
    alt: "Skilled professional working in a contemporary engineering workplace",
    text: "Explore professional migration and permanent residency pathways suited to your qualifications and experience.",
    features: [
      "Professional profile review",
      "Skilled migration pathways",
      "Documentation support",
    ],
    id: "skilled",
  },
  {
    title: "Business Migration",
    image: "/images/business.webp",
    alt: "Entrepreneurs meeting to discuss international business opportunities",
    text: "Explore overseas opportunities for entrepreneurs, founders and established business professionals.",
    features: [
      "Entrepreneur & startup pathways",
      "Business establishment guidance",
      "International business mobility",
    ],
    id: "business",
  },
  {
    title: "Investment Migration",
    image: "/images/investment.webp",
    alt: "Modern international financial district beside the water",
    text: "Consider residency and citizenship-by-investment options based on your goals and available programmes.",
    features: [
      "Investment-based residency",
      "Citizenship by investment",
      "Preliminary pathway guidance",
    ],
    id: "investment",
  },
];
const values = [
  [
    "01",
    "Personalised guidance",
    "We take time to understand your background, priorities and long-term plans.",
  ],
  [
    "02",
    "Transparency & integrity",
    "Understand the requirements, process and possible outcomes before making decisions.",
  ],
  [
    "03",
    "Structured support",
    "Work through the agreed stages with a clear plan and ongoing communication.",
  ],
  [
    "04",
    "Global perspective",
    "Explore education, immigration, business and investment opportunities across borders.",
  ],
];
const steps = [
  [
    "01",
    "Initial consultation",
    "Tell us about your goals, preferences and circumstances.",
  ],
  [
    "02",
    "Profile assessment",
    "We review relevant details and explore possible pathways.",
  ],
  [
    "03",
    "Your roadmap",
    "Discuss requirements, documents and next steps for your chosen pathway.",
  ],
  [
    "04",
    "Ongoing support",
    "Receive guidance and communication throughout the agreed service process.",
  ],
];
const faqs = [
  [
    "What services does Aarez Global provide?",
    "We focus on four divisions: study abroad and student visas, skilled immigration, business migration, and investment migration.",
  ],
  [
    "Can you help me choose a university or find a scholarship?",
    "We help you explore suitable universities, courses and scholarship opportunities based on your academic profile and preferences. Availability and eligibility depend on the institution and scholarship provider.",
  ],
  [
    "How do I know which immigration pathway is suitable?",
    "Start with a consultation or preliminary eligibility review. Our team can explore relevant options based on your profile, goals and current programme requirements.",
  ],
  [
    "Are visa, admission or immigration outcomes guaranteed?",
    "No. Decisions are made by the relevant authorities and institutions. We provide guidance and application assistance, but outcomes remain subject to their requirements and decisions.",
  ],
  [
    "How do I start an enquiry?",
    "Use the consultation form to share your preferred service and destination. A preliminary enquiry is a request for guidance and does not submit an immigration or university application.",
  ],
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span /> AAREZ GLOBAL
              </div>
              <h1 id="hero-title">
                Your gateway to
                <br className="desktop-break" />{" "}
                <span>global opportunities.</span>
              </h1>
              <p>
                Professional guidance for international education, skilled
                migration, business and investment. Take your next step with a
                clear plan and a global perspective.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#consultation">
                  Book a consultation <span aria-hidden="true">↗</span>
                </a>
                <a className="button secondary" href="#services">
                  Explore our services <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="hero-note">
                Personalised advice for individuals, families and businesses.
              </p>
            </div>
            <div className="hero-visual">
              <Image
                src="/images/hero.webp"
                alt="International travellers walking through a modern airport terminal"
                fill
                sizes="(max-width: 800px) 100vw, 58vw"
                preload
                className="hero-image"
              />
              <div className="hero-caption">
                <span className="caption-icon" aria-hidden="true">
                  ↗
                </span>
                <div>
                  <strong>Your ambitions. Our guidance.</strong>
                  <small>Across education, migration and investment</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="division-strip">
          <div className="shell division-inner">
            {services.map((service, index) => (
              <a key={service.id} href={`#${service.id}`}>
                <span className="division-index">0{index + 1}</span>
                <span>{service.title}</span>
                <span className="division-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
        <section
          className="section about shell"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-photo">
            <Image
              src="/images/about.webp"
              alt="Professionals discussing an international mobility plan in a modern office"
              fill
              sizes="(max-width: 800px) 100vw, 48vw"
            />
            <div className="about-frame" aria-hidden="true" />
          </div>
          <div className="about-copy">
            <div className="eyebrow">
              <span /> ABOUT AAREZ GLOBAL
            </div>
            <h2 id="about-title">
              Connecting ambition
              <br />
              with opportunity.
            </h2>
            <p className="lead">
              International decisions can shape your education, career, business
              and future. The right guidance begins with understanding where you
              want to go.
            </p>
            <p>
              Aarez Global is an international education, immigration and global
              mobility consultancy. We assist students, professionals, families,
              entrepreneurs and investors in exploring pathways aligned with
              their individual circumstances.
            </p>
            <div className="about-principles">
              <div>
                <strong>Integrity</strong>
                <span>Honest, transparent guidance</span>
              </div>
              <div>
                <strong>Professionalism</strong>
                <span>Personal attention and a clear process</span>
              </div>
            </div>
            <a className="text-link" href="#why-us">
              Our approach <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section
          className="section services-section"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span /> OUR CORE SERVICES
                </div>
                <h2 id="services-title">
                  Your ambitions,
                  <br />
                  our expertise.
                </h2>
              </div>
              <p>
                Four distinct service divisions, each designed to help you
                explore the international pathways that matter to you.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article
                  className="service-card"
                  id={service.id}
                  key={service.id}
                >
                  <div className="service-photo">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 950px) 50vw, 25vw"
                    />
                  </div>
                  <div className="service-body">
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ul>
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <span aria-hidden="true">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a className="service-link" href="#consultation">
                      Discuss your options <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <DestinationExplorer />
        <section
          className="section shell why-us"
          id="why-us"
          aria-labelledby="why-title"
        >
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> WHY AAREZ GLOBAL
              </div>
              <h2 id="why-title">
                Guidance you can
                <br />
                move forward with.
              </h2>
            </div>
            <p>
              Our approach is built around responsible advice, professional care
              and clear communication throughout your journey.
            </p>
          </div>
          <div className="values-grid">
            {values.map(([number, title, description]) => (
              <article key={number}>
                <span className="value-index">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="process-section section"
          aria-labelledby="process-title"
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span /> OUR PROCESS
                </div>
                <h2 id="process-title">From aspiration to action.</h2>
              </div>
              <p>
                We work with you to understand your options and plan your next
                steps.
              </p>
            </div>
            <ol className="steps">
              {steps.map(([number, title, description]) => (
                <li key={number}>
                  <span className="step-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section
          id="consultation"
          className="consultation section"
          aria-labelledby="consultation-title"
        >
          <div className="shell consultation-inner">
            <div className="consultation-copy">
              <div className="eyebrow light">
                <span /> START YOUR JOURNEY
              </div>
              <h2 id="consultation-title">
                Let's plan your
                <br />
                next chapter.
              </h2>
              <p>
                Share your ambitions and preferred destination with us. An
                initial consultation helps us understand your profile and
                discuss the options relevant to your journey.
              </p>
              <div className="consultation-note">
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Preliminary review</strong>
                  <p>
                    Our team will review your enquiry personally and arrange the
                    next steps.
                  </p>
                </div>
              </div>
              <div className="consultation-note">
                <span aria-hidden="true">✓</span>
                <div>
                  <strong>Responsible guidance</strong>
                  <p>
                    Final decisions remain with the relevant authorities and
                    institutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="form-panel">
              <h3>Book a consultation</h3>
              <p>Complete the details below to request initial guidance.</p>
              <Consultation />
            </div>
          </div>
        </section>
        <section
          className="section faq shell"
          id="faq"
          aria-labelledby="faq-title"
        >
          <div>
            <div className="eyebrow">
              <span /> COMMON QUESTIONS
            </div>
            <h2 id="faq-title">
              Frequently
              <br />
              asked questions.
            </h2>
            <p>
              Find answers to common questions about our services and getting
              started.
            </p>
            <a href="#consultation" className="text-link">
              Ask our team <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Image
              src="/brand-crest.png"
              width={145}
              height={80}
              alt="Aarez Global"
            />
            <h3>Aarez Global</h3>
            <p>Connecting people, education and businesses across borders.</p>
            <a className="button primary" href="#consultation">
              Book a consultation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            <h3>Our services</h3>
            {services.map((service) => (
              <a key={service.id} href={`#${service.id}`}>
                {service.title}
              </a>
            ))}
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#about">About Aarez Global</a>
            <a href="#destinations">Destinations</a>
            <a href="#why-us">Why choose us</a>
            <a href="#faq">FAQs</a>
          </div>
          <div>
            <h3>Get in touch</h3>
            <p>
              Discuss your education, immigration, business or investment goals
              with our team.
            </p>
            <a href="#consultation">
              Send an enquiry <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>
            © {new Date().getFullYear()} Aarez Global. All rights reserved.
          </span>
          <span>International education & global mobility</span>
        </div>
      </footer>
    </>
  );
}
