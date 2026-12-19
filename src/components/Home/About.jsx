import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left: photo */}
          <div className="col-lg-5">
            <div className="about-image">
              <img src="/images/siddharth.jpeg" alt="Siddharth" />
            </div>
          </div>

          {/* Right: content */}
          <div className="col-lg-7">
            <p className="section-eyebrow">About</p>

            <ScrollReveal className="about-title">
              A technology leader focused on systems that last.
            </ScrollReveal>

            <p className="about-text">
              I have spent more than a decade leading IT and engineering teams through
              cloud migrations, platform consolidations, and the adoption of new tools
              across large organizations. My work centers on making technology
              dependable and easy for the business to use.
            </p>

            <p className="about-text">
              Before moving into leadership, I built and ran infrastructure myself. That
              hands-on background shapes how I set priorities, evaluate risk, and
              communicate with both engineers and executives.
            </p>

            <p className="about-signature">— and still close to the details.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
