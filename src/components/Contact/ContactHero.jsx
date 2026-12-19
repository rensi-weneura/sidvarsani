import NetworkGraphic from "@/components/NetworkGraphic";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="container">
        <p className="contact-eyebrow">Contact</p>
        <ScrollReveal as="h1" className="contact-hero-title">
          Let&apos;s talk about what&apos;s <em>next.</em>
        </ScrollReveal>
        <p className="contact-hero-text">
          Every meaningful change starts with a conversation. Tell us where you are, what
          you&apos;re working toward, and the challenges you want to solve.
        </p>
      </div>

      <div className="contact-hero-graphic">
        <NetworkGraphic />
      </div>
    </section>
  );
}
