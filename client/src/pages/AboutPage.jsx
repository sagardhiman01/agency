import { useState, useEffect } from "react";
import { fetchJson } from "../lib/api";

function AboutPage() {
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    fetchJson("/site-content")
      .then(setSiteData)
      .catch(err => console.error("AboutPage fetch error:", err));
  }, []);

  if (!siteData) return <div className="loading-bar">Loading MAC details...</div>;

  const about = siteData.about || {};
  const brandName = siteData.brand?.name || "MAC Studio Hub";

  return (
    <>
      {/* ═══ ABOUT ═══ */}
      <section className="section section-dark">
        <div className="about-section">
          <div className="about-content" data-reveal="left">
            <span className="section-eyebrow">The Man Behind {brandName}</span>
            <h2>{about.founderName}</h2>
            {(about.bio || []).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="about-image-wrap" data-reveal="right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img className="about-image" src={about.founderImage} alt={about.founderName} />
            <p style={{ marginTop: '1rem', color: 'var(--gold)', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {about.founderRole}
            </p>
          </div>
        </div>
      </section>

      {/* ═══ AWARDS ═══ */}
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Awards & Recognitions</span>
          <h2 className="section-title">A Legacy of <span className="gold">Excellence</span></h2>
        </div>
        <div className="awards-row" data-reveal data-delay="2">
          <div className="award-item">
            <span className="award-number">{about.certificates}</span>
            <span className="award-label">Certificates</span>
          </div>
          <div className="award-item">
            <span className="award-number">{about.trophies}</span>
            <span className="award-label">Trophies</span>
          </div>
          <div className="award-item">
            <span className="award-number">{about.experienceYears}</span>
            <span className="award-label">Years Experience</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
