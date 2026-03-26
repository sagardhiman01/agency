import { EXPERIENCE } from "../data";

function ExperiencePage() {
  return (
    <section className="section section-dark">
      <div className="section-heading" data-reveal>
        <span className="section-eyebrow">Professional Journey</span>
        <h2 className="section-title">Career <span className="gold">Timeline</span></h2>
      </div>
      <div className="timeline-grid">
        {EXPERIENCE.map((item, idx) => (
          <div className="timeline-item" key={item.company} data-reveal data-delay={String(Math.min(idx + 1, 6))}>
            <div className="timeline-content">
              <span className="timeline-company">{item.company}</span>
              <span className="timeline-role">{item.role}</span>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperiencePage;
