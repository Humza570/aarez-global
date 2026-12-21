"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Globe2,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { divisions } from "../app/home-content";

const destinations = [
  "United Kingdom",
  "Canada",
  "Australia",
  "United States",
  "Europe",
];
const resources = ["News & Updates", "FAQs", "Our Partners"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const closeMenu = () => {
    setOpen(false);
    setDropdown(null);
  };
  const toggle = (name: string) =>
    setDropdown((current) => (current === name ? null : name));
  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <Globe2 size={17} strokeWidth={1.7} /> Connecting people, education
            and businesses across borders.
          </span>
          <a href="#assessment" onClick={closeMenu}>
            Preliminary Eligibility Assessment <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="container header-inner">
        <a className="site-logo" href="/" aria-label="Aarez Global home">
          <Image
            src="/brand-logo.webp"
            width={420}
            height={301}
            alt="Aarez Global Study Abroad & Immigration"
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
            aria-current="page"
            onClick={closeMenu}
          >
            Home
          </a>
          <span className="nav-item" aria-disabled="true">
            About Us
          </span>
          <div className="nav-dropdown">
            <button
              type="button"
              aria-expanded={dropdown === "services"}
              onClick={() => toggle("services")}
            >
              Our Services <ChevronDown size={14} />
            </button>
            {dropdown === "services" && (
              <div className="dropdown-panel">
                {divisions.map((item) => (
                  <span aria-disabled="true" key={item.id}>
                    {item.title}
                    <ChevronRight size={14} />
                  </span>
                ))}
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
                  <span aria-disabled="true" key={name}>
                    {name}
                    <ChevronRight size={14} />
                  </span>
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
              Resources <ChevronDown size={14} />
            </button>
            {dropdown === "resources" && (
              <div className="dropdown-panel">
                {resources.map((name) => (
                  <span aria-disabled="true" key={name}>
                    {name}
                    <ChevronRight size={14} />
                  </span>
                ))}
              </div>
            )}
          </div>
          <span className="nav-item" aria-disabled="true">
            Contact Us
          </span>
          <a
            className="button button-gold mobile-consult"
            href="#consultation"
            onClick={closeMenu}
          >
            Book a Consultation <ArrowUpRight size={17} />
          </a>
        </nav>
        <a
          className="button button-blue header-cta"
          href="#consultation"
          onClick={closeMenu}
        >
          Book a Consultation <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
