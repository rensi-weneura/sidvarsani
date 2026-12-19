"use client";

import { useEffect, useRef, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
  {
    title: "FutureTech App",
    category: "AI Development",
    image: "/images/project1.png",
    icon: "bi-cpu",
    colors: ["#D8531E", "#4D2B1B"],
    description:
      "A forward-looking platform that brings intelligent tools and insights together in one place.",
    link: "#contact",
  },
  {
    title: "CodeLab",
    category: "Software Development",
    image: "/images/project2.png",
    icon: "bi-code-slash",
    colors: ["#4D2B1B", "#1B1712"],
    description:
      "A collaborative workspace for building, testing, and shipping software with confidence.",
    link: "#contact",
  },
  {
    title: "Vision Inspect",
    category: "Hardware & Computer Vision",
    image: "/images/project3.png",
    icon: "bi-camera-video",
    colors: ["#A09E9B", "#4D2B1B"],
    description:
      "A camera and embedded system that checks products on the line in real time.",
    link: "#contact",
  },
  {
    title: "Robo Lab",
    category: "Robotics & Investigation",
    image: "/images/project4.png",
    icon: "bi-robot",
    colors: ["#D8531E", "#EFE8DC"],
    description:
      "A robotics investigation that turned a physical problem into a tested working prototype.",
    link: "#contact",
  },
];

export default function Projects() {
  const [pill, setPill] = useState({ top: 0, height: 0, visible: false });
  const [selected, setSelected] = useState(null);
  const listRef = useRef(null);

  const showPill = (row) => {
    setPill({ top: row.offsetTop, height: row.offsetHeight, visible: true });
  };

  const hidePill = () => {
    setPill((p) => ({ ...p, visible: false }));
  };

  // Close modal with Escape and lock page scroll while open
  useEffect(() => {
    if (!selected) return;

    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const current = selected !== null ? projects[selected] : null;

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects-header">
          <p className="section-eyebrow">Projects</p>
          <ScrollReveal className="projects-title">Selected work.</ScrollReveal>
        </div>

        <div className="project-list" ref={listRef} onMouseLeave={hidePill}>
          <span
            className={`project-pill ${pill.visible ? "is-visible" : ""}`}
            style={{ transform: `translateY(${pill.top}px)`, height: pill.height }}
            aria-hidden="true"
          />

          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className="project-row"
              onMouseEnter={(e) => showPill(e.currentTarget)}
              onFocus={(e) => showPill(e.currentTarget)}
              onBlur={hidePill}
              onClick={() => setSelected(index)}
            >
              <div
                className="project-tile"
                style={{ "--c1": project.colors[0], "--c2": project.colors[1] }}
              >
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <i className={`bi ${project.icon}`} aria-hidden="true"></i>
                )}
              </div>

              <span className="project-name">{project.title}</span>
              <span className="project-category">{project.category}</span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div
          className="project-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="project-modal">
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            <div
              className="project-modal-visual"
              style={{ "--c1": current.colors[0], "--c2": current.colors[1] }}
            >
              {current.image ? (
                <img src={current.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <i className={`bi ${current.icon}`} aria-hidden="true"></i>
              )}
            </div>

            <div className="project-modal-body">
              <h3 className="project-modal-title">{current.title}</h3>
              <p className="project-modal-meta">
                {current.category}
              </p>
              <p className="project-modal-text">{current.description}</p>
              <a href={current.link} className="project-modal-link" onClick={() => setSelected(null)}>
                View project <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

