import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactHero from "@/components/Contact/ContactHero";
import ContactForm from "@/components/Contact/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Contact | Your Name",
  description: "Start a conversation about technology leadership, AI, and systems that last.",
};

const checklist = [
  "A thoughtful reply from me, not an automated sequence.",
  "A first conversation focused on your context and goals.",
  "Clear next steps if there is a good fit.",
];

export default function ContactPage() {
  return (
    <>
      <main>
        <ContactHero />

        <section className="contact-section">
          <div className="container">
            <div className="row g-5 align-items-start">
              <div className="col-lg-5 contact-info-column">
                <p className="section-eyebrow">Inquiry</p>
                <ScrollReveal className="contact-info-title">Tell us about your project.</ScrollReveal>
                <p className="contact-info-text">
                  Share a little about your goals and priorities. We&apos;ll use this to
                  understand your needs and suggest the right next steps.
                </p>

                <ul className="contact-checklist">
                  {checklist.map((item) => (
                    <li key={item}>
                      <i className="bi bi-check2" aria-hidden="true"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-lg-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
