"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { ArrowUpRight, ClipboardCheck, MessageCircle } from "lucide-react";
import { divisions } from "../app/home-content";
import { contact } from "../app/contact";
import { destinations as destinationProfiles } from "../app/destination-content";

const destinations = [
  ...new Set([
    ...destinationProfiles.map(({ name }) => name),
    ...divisions.flatMap((division) => division.destinations).filter((name) => name !== "Other international destinations"),
  ]),
  "Other / undecided",
];
const education = [
  "Secondary school",
  "Intermediate / diploma",
  "Bachelor’s degree",
  "Master’s degree",
  "Doctorate",
  "Other",
];

export default function Consultation() {
  const [mode, setMode] = useState<"consultation" | "assessment">(
    "consultation",
  );
  const [message, setMessage] = useState("");
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#assessment") setMode("assessment");
      if (window.location.hash === "#consultation") setMode("consultation");
    };
    sync();
    // a service page can hand over its service to the form
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("service");
    const match = divisions.find((item) => item.slug === wanted);
    const select = document.querySelector<HTMLSelectElement>('select[name="service"]');
    if (match && select) select.value = match.title;
    const destination = destinationProfiles.find(({ slug }) => slug === params.get("destination"));
    const destinationSelect = document.querySelector<HTMLSelectElement>('select[name="destination"]');
    if (destination && destinationSelect) destinationSelect.value = destination.name;
    const selectEnquiryMode = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target && link.target !== "_self") return;
      if (link.origin !== window.location.origin || link.pathname !== window.location.pathname) return;
      if (link.hash === "#assessment") setMode("assessment");
      if (link.hash === "#consultation") setMode("consultation");
    };
    document.addEventListener("click", selectEnquiryMode);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      document.removeEventListener("click", selectEnquiryMode);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);
  const [sending, setSending] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState("");
  const assessment = mode === "assessment";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const lead = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    setMessage("");
    setWhatsappLink("");
    const summary = [
      `New ${mode} enquiry`,
      `Name: ${lead.name}`,
      `Service: ${lead.service}`,
      `Destination: ${lead.destination}`,
      lead.requirements && `Requirements: ${lead.requirements}`,
    ]
      .filter(Boolean)
      .join("\n");
    const fallback = `https://wa.me/${contact.phoneHref.slice(1)}?text=${encodeURIComponent(summary)}`;
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, type: mode }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true || !Number.isSafeInteger(result.reference) || result.reference < 1) {
        throw new Error(result?.message || "Your enquiry was not confirmed. Please try again.");
      }
      const reference = `AG-${String(result.reference).padStart(6, "0")}`;
      const confirmation = assessment
        ? "Thank you for submitting your eligibility assessment. Our team will review your details and contact you using the information you provided."
        : "Thank you for requesting a consultation. Our team will contact you using the information you provided to discuss the next steps.";
      form.reset();
      setMessage(`Enquiry received. Enquiry ID: ${reference}.`);
      void Swal.fire({
        icon: "success",
        title: "Thank you for contacting Aarez Global",
        text: confirmation,
        footer: `Enquiry ID: ${reference}`,
        confirmButtonText: "Done",
        confirmButtonColor: "#5535a5",
      });
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : "Your enquiry was not sent. Please try again.";
      setMessage(message);
      setWhatsappLink(fallback);
      void Swal.fire({ icon: "error", title: "Submission could not be confirmed", text: message, confirmButtonText: "Back to form", confirmButtonColor: "#5535a5" });
    } finally {
      setSending(false);
    }
  }
  return (
    <div className="enquiry-panel">
      <div className="form-tabs" role="group" aria-label="Enquiry type">
        <button
          type="button"
          aria-pressed={!assessment}
          onClick={() => {
            setMode("consultation");
            setMessage("");
          }}
        >
          <MessageCircle size={19} /> Consultation
        </button>
        <button
          type="button"
          aria-pressed={assessment}
          onClick={() => {
            setMode("assessment");
            setMessage("");
          }}
        >
          <ClipboardCheck size={19} /> Eligibility Assessment
        </button>
      </div>
      <div className="form-content" id="assessment">
        <h3>
          {assessment
            ? "Preliminary Eligibility Assessment"
            : "Start Your Journey Today"}
        </h3>
        <p>
          {assessment
            ? "Share your profile for preliminary review by our team."
            : "Complete the form below and our team will contact you."}
        </p>
        <form className="enquiry-form" onSubmit={submit}>
          <div className="field-grid">
            <label>
              Full Name
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="Enter your full name"
              />
            </label>
            <label>
              Email Address
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
              />
            </label>
          </div>
          <div className="field-grid">
            <label>
              Contact Number / WhatsApp
              <input
                required
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Including country code"
              />
            </label>
            <label>
              Country of Residence
              <input
                required
                name="residence"
                autoComplete="country-name"
                placeholder="Country of residence"
              />
            </label>
          </div>
          {assessment && (
            <>
              <div className="field-grid">
                <label>
                  Age
                  <input
                    required
                    name="age"
                    type="number"
                    min="16"
                    max="100"
                    placeholder="Your age"
                  />
                </label>
                <label>
                  Education
                  <select required name="education" defaultValue="">
                    <option value="" disabled>
                      Select education
                    </option>
                    {education.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Professional Experience
                <input
                  required
                  name="experience"
                  placeholder="Your occupation and years of experience"
                />
              </label>
            </>
          )}
          <div className="field-grid">
            <label>
              Service Required
              <select required name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {divisions.map((item) => (
                  <option key={item.id}>{item.title}</option>
                ))}
              </select>
            </label>
            <label>
              Preferred Destination
              <select required name="destination" defaultValue="">
                <option value="" disabled>
                  Select destination
                </option>
                {destinations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Brief Description of Your Requirements
            <textarea
              name="requirements"
              rows={3}
              placeholder="Tell us about your goals"
            />
          </label>
          <label className="consent">
            <input required type="checkbox" name="consent" /> I agree to be
            contacted about my enquiry.
          </label>
          <button className="button button-blue form-button" type="submit" disabled={sending}>
            {sending
              ? "Sending…"
              : assessment
                ? "Request Preliminary Assessment"
                : "Request a Consultation"}{" "}
            <ArrowUpRight size={19} />
          </button>
          <p className="form-status" role="status">
            {message}
          </p>
          {whatsappLink && (
            <a className="button button-gold" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Send on WhatsApp <ArrowUpRight size={18} />
            </a>
          )}
        </form>
      </div>
    </div>
  );
}
