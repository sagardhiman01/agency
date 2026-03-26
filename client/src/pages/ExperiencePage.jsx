import { useState, useEffect } from "react";
import { fetchJson } from "../lib/api";

function ExperiencePage() {
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    fetchJson("/site-content").then(setSiteData).catch(console.error);
  }, []);

  if (!siteData) return <div className="loading-bar">Loading Experience...</div>;

  const experience = siteData.experience || [];

  return (
    <section className="section section-darker">
      <div className="section-heading" data-reveal>
        <span className="section-eyebrow">Professional Journey</span>
        <h2 className="section-title">Career <span className="gold">Timeline</span></h2>
      </div>
      <div className="timeline-grid">
        {experience.map((item, idx) => (
          <div className="timeline-item" key={idx} data-reveal data-delay={String(Math.min(idx + 1, 6))}>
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
