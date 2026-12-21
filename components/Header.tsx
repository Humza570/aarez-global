"use client";

import Image from "next/image";
import { useState } from "react";

const navigation = [
  "About Us",
  "Our Services",
  "Destinations",
  "Resources",
  "Contact",
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="shell utility-inner">
          <span>International education, immigration & global mobility</span>
          <a href="#consultation">
            Speak with our team <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="shell nav-inner">
        <a className="brand" href="/" aria-label="Aarez Global home">
          <Image
            src="/brand-crest.png"
            width={110}
            height={60}
            alt="Aarez Global"
            priority
          />
          <span className="brand-wordmark">
            AAREZ <b>GLOBAL</b>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <nav
          id="main-navigation"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
        >
          <a className="current" href="/" aria-current="page">
            Home
          </a>
          {navigation.map((link) => (
            <span key={link} aria-disabled="true">
              {link}
            </span>
          ))}
        </nav>
        <a className="button nav-cta" href="#consultation">
          Book a consultation <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
