import { SERVICES, EQUIPMENT } from "../data";

function ServicesPage() {
  return (
    <>
      {/* ═══ SERVICES ═══ */}
      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="section-title">Our <span className="gold">Services</span></h2>
        </div>
        <div className="services-grid">
          {SERVICES.map((svc, idx) => (
            <div className="service-card" key={svc.name} data-reveal data-delay={String(Math.min(idx % 4 + 1, 6))}>
              <div className="service-icon">{svc.icon}</div>
              <h3>{svc.name}</h3>
              <p>{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ WORKING SOFTWARE ═══ */}
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Powered By</span>
          <h2 className="section-title">Our <span className="gold">Working Software</span></h2>
        </div>
        <div className="equipment-grid" data-reveal>
          {EQUIPMENT.map((eq) => (
            <div className="equipment-card" key={eq.name}>
              <span>{eq.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <section className="marquee-section">
        <div className="marquee-track">
          <span>Bridal Shoot</span>
          <span>•</span>
          <span>6K Cinematic Video</span>
          <span>•</span>
          <span>Song & Movie Shoot</span>
          <span>•</span>
          <span>Netflix Webseries</span>
          <span>•</span>
          <span>WhatsApp Business</span>
          <span>•</span>
          <span>School ID Cards</span>
          <span>•</span>
          <span>Podcast Shoot</span>
          <span>•</span>
          <span>Bridal Shoot</span>
          <span>•</span>
          <span>6K Cinematic Video</span>
          <span>•</span>
          <span>Song & Movie Shoot</span>
          <span>•</span>
          <span>Netflix Webseries</span>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
