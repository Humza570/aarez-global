"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { divisions } from "../app/home-content";

const pendingResources = [
  "News & Updates",
  "Our Partners",
  "Privacy Policy",
  "Terms & Conditions",
  "Immigration Disclaimer",
];

const destinations = [
  "United Kingdom",
  "Canada",
  "Europe",
  "Australia",
  "China",
  "United States",
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const closeMenu = () => {
    setOpen(false);
    setDropdown(null);
  };
  const toggle = (name: string) =>
    setDropdown((current) => (current === name ? null : name));
  return (
    <header
      className={scrolled ? "header is-scrolled" : "header"}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="container header-inner">
        <a className="site-logo" href="/" aria-label="Aarez Global home">
          <Image
            unoptimized
            src="/aarez-logo.png"
            width={700}
            height={195}
            alt=""
            preload
          />
        </a>
        <button
          className="mobile-toggle"
          onClick={() => {
            setOpen(!open);
            setDropdown(null);
          }}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={open ? "navigation visible" : "navigation"}
        >
          <a
            href="/"
            className="nav-home"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={closeMenu}
          >
            Home
          </a>
          <a
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={closeMenu}
          >
            About Us
          </a>
          <div className="nav-dropdown services-nav">
            <a
              href="/services"
              aria-current={pathname === "/services" ? "page" : undefined}
              onClick={closeMenu}
            >
              Our Services
            </a>
            <button
              type="button"
              aria-label="Toggle service links"
              aria-expanded={dropdown === "services"}
              onClick={() => toggle("services")}
            >
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {dropdown === "services" && (
              <div className="dropdown-panel">
                {["business", "investment", "study", "skilled"].map((id) => {
                  const item = divisions.find((division) => division.id === id)!;
                  const href = `/services/${item.slug}`;
                  return (
                    <a
                      href={href}
                      key={item.id}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {item.title}
                      <ChevronRight size={14} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          <div className="nav-dropdown">
            <button
              type="button"
              aria-expanded={dropdown === "destinations"}
              onClick={() => toggle("destinations")}
            >
              Destinations <ChevronDown size={14} />
            </button>
            {dropdown === "destinations" && (
              <div className="dropdown-panel">
                {destinations.map((name) => (
                  <a
                    href="/#destinations"
                    key={name}
                    onClick={() => {
                      // read by the home page when coming from another page
                      if (pathname !== "/") sessionStorage.setItem("aarez:destination", name);
                      window.dispatchEvent(
                        new CustomEvent("aarez:destination", { detail: name }),
                      );
                      closeMenu();
                    }}
                  >
                    {name}
                    <ChevronRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="nav-dropdown">
            <button
              type="button"
              aria-expanded={dropdown === "resources"}
              onClick={() => toggle("resources")}
            >
              News &amp; Resources <ChevronDown size={14} aria-hidden="true" />
            </button>
            {dropdown === "resources" && (
              <div className="dropdown-panel">
                <a href="/#faq" onClick={closeMenu}>
                  FAQs <ChevronRight size={14} aria-hidden="true" />
                </a>
                <a href="/#assessment" onClick={closeMenu}>
                  Eligibility Assessment <ChevronRight size={14} aria-hidden="true" />
                </a>
                {pendingResources.map((label) => (
                  <span key={label} aria-disabled="true">{label}</span>
                ))}
              </div>
            )}
          </div>
          <a href="/#consultation" onClick={closeMenu}>
            Contact Us
          </a>
          <a
            className="button button-gold mobile-consult"
            href="/#consultation"
            onClick={closeMenu}
          >
            Book a Consultation <ArrowUpRight size={17} />
          </a>
        </nav>
        <a
          className="button button-blue header-cta"
          href="/#consultation"
          onClick={closeMenu}
        >
          Book a Consultation <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
