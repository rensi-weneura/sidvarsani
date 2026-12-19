import ScrollReveal from "@/components/ScrollReveal";

const points = [
  {
    icon: "bi-file-earmark-text",
    title: "Invest in Bold Founders Like You",
    text: "Providing funding and mentorship to ambitious entrepreneurs in AI, fintech, biotech, and emerging technologies.",
  },
  {
    icon: "bi-arrows-angle-expand",
    title: "Scale Your Game Changing Ideas",
    text: "Turning your vision into an industry-defining company.",
  },
  {
    icon: "bi-people-fill",
    title: "Connect You to Innovation Ecosystems",
    text: "Giving you access to top-tier advisors, networks, and industry-leading expertise.",
  },
  {
    icon: "bi-gem",
    title: "Champions Diversity in Tech",
    text: "Making sure underrepresented founders, especially women, get the support they deserve.",
  },
];

export default function Support() {
  return ( 
    <section id="services" className="support">
      <div className="container">
        <ScrollReveal className="support-title">Helping You Succeed</ScrollReveal>

        <div className="support-points">
          {points.map((point) => (
            <div key={point.title} className="support-point">
              <div className="support-icon">
                <i className={`bi ${point.icon}`} aria-hidden="true"></i>
              </div>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </div>
          ))}
        </div>

        <div className="support-arches">
          <img
            src="/images/Sunset_Skyline_in_an_Arched_Frame-removebg-preview.png"
            alt="Skyline framed by an arch at sunset"
          />
          <img
            src="/images/Dubai_Skyline_at_Sunset-removebg-preview.png"
            alt="Dubai skyline at sunset"
          />
        </div>
      </div>
    </section>
  );
}

