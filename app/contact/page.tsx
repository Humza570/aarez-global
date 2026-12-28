import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Swoosh from "../../components/Swoosh";
import Consultation from "../../components/Consultation";
import { contact, whatsappHref } from "../contact";

const description = "Contact Aarez Global in Lahore for study abroad, skilled immigration, business migration and investment migration enquiries.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: "/contact" } : undefined,
};

const contactOptions = [
  { label: "Call Us Now", detail: contact.phone, href: `tel:${contact.phoneHref}`, icon: Phone },
  { label: "WhatsApp Us", detail: "Chat with our team", href: whatsappHref, icon: MessageCircle, external: true },
  { label: "Send an Email", detail: contact.email, href: `mailto:${contact.email}`, icon: Mail },
  { label: "Get Directions", detail: contact.address, href: contact.mapHref, icon: MapPin, external: true },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="service-directory contact-page">
        <section className="service-masthead contact-masthead">
          <div className="container contact-masthead-copy">
            <div>
              <nav className="service-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span>
                <span aria-current="page">Contact Us</span>
              </nav>
              <h1>Let&#39;s Make Your Global Ambitions a Reality</h1>
              <p>Whether you are planning to study abroad, explore immigration opportunities or invest internationally, Aarez Global is ready to assist.</p>
              <a className="button button-gold" href="#enquiry">Request an Appointment <ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
        <section className="service-directory-section info-body" aria-label="Contact options and enquiries">
          <Swoosh from="night" />
          <div className="container contact-page-grid">
            <section id="enquiry" className="contact-page-form" aria-labelledby="enquiry-heading">
              <h2 id="enquiry-heading">How can we help?</h2>
              <Consultation />
            </section>
            <aside className="contact-office" aria-labelledby="office-heading">
              <div className="contact-office-photo">
                <Image src="/images/about.webp" alt="" fill sizes="(max-width: 850px) 92vw, 36vw" unoptimized />
                <h2 id="office-heading">Lahore Office</h2>
              </div>
              <address className="contact-page-options">
                {contactOptions.map(({ label, detail, href, icon: Icon, external }) => (
                  <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                    <Icon size={20} aria-hidden="true" />
                    <span><strong>{label}</strong><span>{detail}</span></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </address>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
