"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import { divisions } from "../app/home-content";
import { destinations } from "../app/destination-content";
import { resourceLinks } from "../app/info-links";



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
  const desktopHover = (event: PointerEvent<HTMLDivElement>) =>
    event.pointerType === "mouse" && window.matchMedia("(min-width: 1101px) and (any-hover: hover)").matches;

  const hoverHandlers = (name: string) => ({
    onPointerEnter: (event: PointerEvent<HTMLDivElement>) => {
      if (desktopHover(event)) setDropdown(name);
    },
    onPointerLeave: (event: PointerEvent<HTMLDivElement>) => {
      if (desktopHover(event)) {
        setDropdown((current) => (current === name ? null : current));
      }
    },
  });

  return (
    <header
      className={scrolled ? "header is-scrolled" : "header"}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="container header-inner">
        <Link className="site-logo" href="/" aria-label="Aarez Global home">
          <Image
            unoptimized
            src="/aarez-logo.png"
            width={700}
            height={195}
            alt=""
            preload
          />
        </Link>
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
          <Link
            href="/"
            className="nav-home"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={closeMenu}
          >
            About Us
          </Link>
          <div className="nav-dropdown services-nav" {...hoverHandlers("services")} data-active={pathname === "/services" || pathname.startsWith("/services/") || undefined}>
            <Link
              href="/services"
              aria-current={pathname === "/services" ? "page" : undefined}
              onClick={closeMenu}
            >
              Our Services
            </Link>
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
                    <Link
                      href={href}
                      key={item.id}
                      aria-current={pathname === href ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {item.title}
                      <ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <div className="nav-dropdown services-nav" {...hoverHandlers("destinations")} data-active={pathname === "/destinations" || pathname.startsWith("/destinations/") || undefined}>
            <Link href="/destinations" aria-current={pathname === "/destinations" ? "page" : undefined} onClick={closeMenu}>
              Destinations
            </Link>
            <button
              type="button"
              aria-label="Toggle destination links"
              aria-expanded={dropdown === "destinations"}
              onClick={() => toggle("destinations")}
            >
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {dropdown === "destinations" && (
              <div className="dropdown-panel destination-nav-panel">
                {destinations.map(({ name, slug }) => {
                  const href = `/destinations/${slug}`;
                  return (
                    <Link href={href} key={slug} aria-current={pathname === href ? "page" : undefined} onClick={closeMenu}>
                      {name}<ChevronRight size={14} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <div className="nav-dropdown" {...hoverHandlers("resources")} data-active={resourceLinks.some(({ slug }) => pathname === `/${slug}`) || undefined}>
            <button
              type="button"
              aria-expanded={dropdown === "resources"}
              onClick={() => toggle("resources")}
            >
              News &amp; Resources <ChevronDown size={14} aria-hidden="true" />
            </button>
            {dropdown === "resources" && (
              <div className="dropdown-panel">
                {resourceLinks.map(({ slug, label }) => (
                  <Link href={`/${slug}`} key={slug} aria-current={pathname === `/${slug}` ? "page" : undefined} onClick={closeMenu}>
                    {label}<ChevronRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={closeMenu}>
            Contact Us
          </Link>
          <Link
            className="button button-blue mobile-consult"
            href="/#consultation"
            onClick={closeMenu}
          >
            Book a Consultation <ArrowUpRight size={17} />
          </Link>
        </nav>
        <Link
          className="button button-blue header-cta"
          href="/#consultation"
          onClick={closeMenu}
        >
          Book a Consultation <ArrowUpRight size={18} />
        </Link>
      </div>
    </header>
  );
}
