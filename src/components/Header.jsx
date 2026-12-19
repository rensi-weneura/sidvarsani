"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Offerings", href: "/#offerings" },
  { label: "Support", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="container d-flex align-items-center justify-content-between py-3">
        <a href="#top" className="brand">
          Your Name<span className="brand-dot">.</span>
        </a>

        {/* Desktop menu */}
        <div className="d-none d-lg-flex align-items-center gap-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link-custom">
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="menu-toggle d-lg-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="d-lg-none border-top px-4 py-3" style={{ background: "var(--cream)" }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="d-block nav-link-custom px-0 py-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
