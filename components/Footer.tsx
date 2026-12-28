import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { contact, socialProfiles, whatsappHref } from "../app/contact";
import { divisions } from "../app/home-content";
import { policyLinks } from "../app/info-links";

export default function Footer() {
  return (
    <footer className="site-footer redesigned-footer">
      <div className="container footer-callout">
        <div>
          <h2>Ready to take the next step?</h2>
          <p>
            Book your consultation with Aarez Global today.
          </p>
        </div>
        <a className="button button-gold" href="/#consultation">
          Book a Consultation <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="container footer-main">
        <div className="footer-identity">
          <a href="/" aria-label="Aarez Global home">
            <Image
              unoptimized
              src="/aarez-logo.png"
              alt="Aarez Global"
              width={700}
              height={195}
            />
          </a>
          <p>
            <strong>Ambition Knows No Borders.</strong>
            <br />
            Connecting people, education, businesses and opportunities across
            borders.
          </p>
          <div className="footer-social">
            {socialProfiles.map(({ name, icon: Icon, href }) =>
              href === "#" ? (
                <span key={name} aria-label={name} title={name}>
                  <Icon size={17} />
                </span>
              ) : (
                <a key={name} href={href} aria-label={name}>
                  <Icon size={17} />
                </a>
              ),
            )}
          </div>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/about#leadership">Our Leadership</a>
          <a href="/services">Our Services</a>
          <a href="/destinations">Destinations</a>
          <a href="/#process">Our Process</a>
          <a href="/#faq">FAQs</a>
          <a href="/contact">Contact Us</a>
        </div>
        <div className="footer-links">
          <h3>Our Services</h3>
          {divisions.map((item) => (
            <a key={item.id} href={`/services/${item.slug}`}>
              {item.title}
            </a>
          ))}
          <a href="/#assessment">Eligibility Assessment</a>
        </div>
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <address>
            <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
              <MapPin size={20} />
              <span>
                {contact.address}
                <small>
                  Get directions <ArrowUpRight size={12} />
                </small>
              </span>
            </a>
            <a href={`tel:${contact.phoneHref}`}>
              <Phone size={18} />
              <span>{contact.phone}</span>
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={18} />
              <span>{contact.email}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
          </address>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Aarez Global. All Rights Reserved.</p>
        <nav aria-label="Website policies">
          {policyLinks.map(({ slug, label }) => (
            <a href={`/${slug}`} key={slug}>{label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
