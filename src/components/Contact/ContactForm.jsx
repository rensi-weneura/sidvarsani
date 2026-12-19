"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const budgets = ["< $5k", "$5k – $10k", "$10k – $25k", "$25k+"];

export default function ContactForm() {
  const [budget, setBudget] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect this to your backend or form service later
    setSubmitted(true);
  };

  return (
    <div className="contact-form-card">
      <ScrollReveal className="contact-form-title">Start a conversation</ScrollReveal>
      <p className="contact-form-note">Fields marked with * are required.</p>

      {submitted ? (
        <div className="contact-success">
          Thank you. We&apos;ll get back to you within 1–2 business days.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="contact-label">
                Full name <span className="req">*</span>
              </label>
              <input className="contact-input" type="text" placeholder="Enter your full name" required />
            </div>

            <div className="col-md-6">
              <label className="contact-label">
                Work email <span className="req">*</span>
              </label>
              <input className="contact-input" type="email" placeholder="you@company.com" required />
            </div>

            <div className="col-md-6">
              <label className="contact-label">Company name</label>
              <input className="contact-input" type="text" placeholder="Your organization" />
            </div>

            <div className="col-md-6">
              <label className="contact-label">Your role</label>
              <input className="contact-input" type="text" placeholder="e.g. Founder, CEO, Director" />
            </div>

            <div className="col-12">
              <label className="contact-label">
                Service of interest <span className="req">*</span>
              </label>
              <select className="contact-select" required defaultValue="">
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Robotics &amp; Investigation</option>
                <option>Software Development</option>
                <option>Hardware &amp; Computer Vision</option>
                <option>AI Development</option>
              </select>
            </div>

            <div className="col-12">
              <label className="contact-label">Budget range</label>
              <div className="contact-chips">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`contact-chip ${budget === b ? "is-active" : ""}`}
                    onClick={() => setBudget(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-12">
              <label className="contact-label">
                Tell us about your challenge <span className="req">*</span>
              </label>
              <textarea
                className="contact-textarea"
                placeholder="What are you looking to achieve, improve, or change?"
                required
              ></textarea>
            </div>

            <div className="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3 mt-2">
              <button type="submit" className="contact-submit">
                Send inquiry <i className="bi bi-arrow-right"></i>
              </button>
              <span className="contact-form-note m-0">
                By submitting, you agree to our privacy policy.
              </span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
