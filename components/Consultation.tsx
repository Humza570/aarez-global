"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ClipboardCheck, MessageCircle } from "lucide-react";
import { divisions } from "../app/home-content";

const destinations = [
  "United Kingdom",
  "Canada",
  "Australia",
  "United States",
  "Europe",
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
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const assessment = mode === "assessment";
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
            : "Complete the form below to request a consultation."}
        </p>
        <form
          className="enquiry-form"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage(
              "Preview only. Enquiry delivery will be enabled once the Laravel lead inbox is connected.",
            );
          }}
        >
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
          <button className="button button-blue form-button" type="submit">
            {assessment
              ? "Request Preliminary Assessment"
              : "Request a Consultation"}{" "}
            <ArrowUpRight size={19} />
          </button>
          <p className="form-status" role="status">
            {message}
          </p>
        </form>
      </div>
    </div>
  );
}
