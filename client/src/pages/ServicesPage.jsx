import { useState, useEffect } from "react";
import { fetchJson } from "../lib/api";

function ServicesPage() {
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    fetchJson("/site-content").then(setSiteData).catch(console.error);
  }, []);

  if (!siteData) return <div className="loading-bar">Loading Services...</div>;

  const services = siteData.services || [];
  const equipment = siteData.equipment || [];
  const marquee = siteData.marquee || [];

  return (
    <>
      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="section-title">Our <span className="gold">Services</span></h2>
        </div>
        <div className="services-grid">
          {services.map((svc, idx) => (
            <div className="service-card" key={idx} data-reveal data-delay={String(Math.min(idx % 4 + 1, 6))}>
              <div className="service-icon">{svc.icon || "✨"}</div>
              <h3>{svc.name}</h3>
              <p>{svc.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Powered By</span>
          <h2 className="section-title">Our <span className="gold">Working Software</span></h2>
        </div>
        <div className="equipment-grid" data-reveal>
          {equipment.map((eq, i) => (
            <div className="equipment-card" key={i}>
              {eq.logo && <img src={eq.logo} alt={eq.name} className="equipment-logo" style={{ maxHeight: '40px', marginBottom: '10px' }} />}
              <span>{eq.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="marquee-section">
        <div className="marquee-track">
          {marquee.concat(marquee).map((item, i) => (
            <span key={i}>{item} <small>•</small> </span>
          ))}
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
