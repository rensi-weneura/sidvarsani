import ScrollReveal from "@/components/ScrollReveal";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <ScrollReveal as="h1" className="hero-title">
          IT leader building <span style={{ color: "var(--orange)" }}>what comes next.</span>
        </ScrollReveal>

        <p className="hero-text">
          I help organizations modernize their technology, adopt AI responsibly, and
          turn complex systems into measurable business growth.
        </p>

        <a href="#contact" className="btn btn-primary-custom">
          Contact us
        </a>
      </div>
    </section>
  );
} 
