import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Swoosh from "../../components/Swoosh";
import { chairman, coreValues, leadership, mission } from "../home-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Aarez Global is an international education, immigration and global mobility consultancy dedicated to connecting people with opportunities around the world.",
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/about" } : undefined,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="about-page">
        <section className="page-banner">
          <Image
            unoptimized
            src="/images/slide-business.webp"
            alt=""
            fill
            sizes="100vw"
            preload
          />
          <div className="container">
            <h1>About Us</h1>
            <p>Connecting people, education and businesses across borders.</p>
          </div>
        </section>

        <section className="band band-white" id="who-we-are">
          <Swoosh from="photo" />
          <div className="container who-grid">
            <div className="who-copy">
              <h2>Who We Are</h2>
              <p className="who-lead">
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
              <Link className="button button-blue" href="/#consultation">
                Speak to an Advisor <ArrowRight size={18} />
              </Link>
            </div>
            <div className="who-photo">
              <Image
                unoptimized
                src="/images/about.webp"
                alt="International business professionals discussing opportunities"
                fill
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
          </div>
        </section>

        <section className="band band-blue" id="vision-mission">
          <Swoosh from="white" />
          <div className="container charter">
            <div className="charter-row">
              <h2>Our Vision</h2>
              <p>
                To become a trusted international consultancy recognised for
                connecting individuals, families and businesses with global
                opportunities through excellence, integrity and professional
                expertise.
              </p>
            </div>
            <div className="charter-row">
              <h2>Our Mission</h2>
              <div>
                <p>
                  To empower our clients with the knowledge, guidance and
                  support needed to pursue their international ambitions.
                </p>
                <h3>We strive to:</h3>
                <ul className="strive-list">
                  {mission.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="charter-row" id="values">
              <h2>Our Core Values</h2>
              <ul className="value-line">
                {coreValues.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="band band-white" id="chairman">
          <Swoosh from="royal" />
          <div className="container letter-grid">
            <figure>
              <div className="letter-photo">
                <Image
                  unoptimized
                  src="/images/chairman.webp"
                  alt={`${chairman.name}, ${chairman.role}`}
                  fill
                  sizes="(max-width: 800px) 100vw, 380px"
                />
              </div>
              <figcaption>
                <strong>{chairman.name}</strong>
                <span>{chairman.role}</span>
              </figcaption>
            </figure>
            <div>
              <h2>A Message from the Chairman</h2>
              {chairman.message.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="band band-blue" id="leadership">
          <Swoosh from="white" />
          <div className="container charter">
            <div className="charter-row">
              <h2>Our Leadership</h2>
              <ul className="leader-list">
                {leadership.map((person) => (
                  <li key={person.role}>
                    <strong>{person.name}</strong>
                    <span>{person.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
