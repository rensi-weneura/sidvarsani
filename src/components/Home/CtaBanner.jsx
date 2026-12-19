import ChartGraphic from "@/components/ChartGraphic";
import ScrollReveal from "@/components/ScrollReveal";

export default function CtaBanner() {
  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <p className="cta-eyebrow">Your next chapter starts here</p>

            <ScrollReveal className="cta-title">
              Ready to move your business <em>forward?</em>
            </ScrollReveal>

            <p className="cta-text">
              Let&apos;s understand where you are, explore where you want to go, and identify
              the steps that can take you there.
            </p>

            <div className="cta-actions">
              <a href="/contact" className="cta-btn-light">
                Book a Consultation
                <span className="cta-btn-icon">
                  <i className="bi bi-bar-chart-fill" aria-hidden="true"></i>
                </span>
              </a>
              <a href="/#offerings" className="cta-btn-outline">
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="cta-graphic">
            <ChartGraphic />
          </div>
        </div>
      </div>
    </section>
  );
}
