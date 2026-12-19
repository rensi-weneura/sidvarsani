import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    icon: "bi-robot",
    title: "Robotics & Investigation",
    text: "Turning complex physical problems into tested, working solutions. I design and test robots and physical systems, working through real-world problems step by step until each solution performs reliably outside the lab.",
  },
  {
    icon: "bi-code-slash",
    title: "Software Development",
    text: "Reliable web and enterprise software built to scale. I build applications and systems with clean architecture, maintainable code, and performance in mind, from front-end interfaces to back-end APIs.",
  },
  {
    icon: "bi-camera-video",
    title: "Hardware & Computer Vision",
    text: "Reliable web and enterprise software built to scale. I build applications and systems with clean architecture, maintainable code, and performance in mind, from front-end interfaces to back-end APIs.",
  },
  {
    icon: "bi-cpu",
    title: "AI Development",
    text: "Practical AI that automates decisions and adds real value. I build AI solutions that automate repetitive decisions and turn data into action, integrated into your workflow to deliver measurable results.",
  },
];

export default function Services() {
  return (
    <section id="offerings" className="services">
      <div className="container">
        <div className="services-header">
          <p className="section-eyebrow">Services</p>
          <ScrollReveal className="services-title">What I build and investigate.</ScrollReveal>
        </div>

        <div className="row g-3">
          {services.map((service) => (
            <div key={service.title} className="col-md-6">
              <div className="service-card">
                <i className={`bi ${service.icon} service-icon`} aria-hidden="true"></i>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-text">{service.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

