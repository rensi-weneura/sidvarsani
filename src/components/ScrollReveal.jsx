"use client";

import { useEffect, useRef } from "react";

export default function ScrollReveal({ as: Tag = "h2", className = "", children }) {
  const headingRef = useRef(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let observer;
    try {
      // Only hide after hydration. Server rendered headings stay readable if JS fails.
      heading.classList.add("reveal-ready");
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          heading.classList.add("is-visible");
          observer.disconnect();
        },
        { threshold: 0, rootMargin: "0px 0px -8% 0px" },
      );

      observer.observe(heading);
    } catch {
      heading.classList.remove("reveal-ready");
    }
    return () => {
      observer?.disconnect();
      heading.classList.remove("reveal-ready");
    };
  }, []);

  return (
    <Tag
      ref={headingRef}
      className={`${className} scroll-reveal`.trim()}
    >
      {children}
    </Tag>
  );
}
