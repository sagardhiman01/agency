import { PLACEHOLDER } from "../data";

function AboutPage() {
  return (
    <>
      {/* ═══ ABOUT ═══ */}
      <section className="section section-dark">
        <div className="about-section">
          <div className="about-content" data-reveal="left">
            <span className="section-eyebrow">The Man Behind MAC Studio Hub</span>
            <h2>Mayank Kumar Dhiman</h2>
            <p>
              With over <strong style={{ color: '#D4AF37' }}>16 years</strong> of diverse industry experience, Mayank Kumar Dhiman
              has been a trailblazer in both engineering and sales leadership. From Nokia to Google, from Sony to Samsung —
              his journey reflects relentless excellence and innovation.
            </p>
            <p>
              Currently leading as a top performer in digital marketing, Mayank has consistently ranked as
              a <strong style={{ color: '#D4AF37' }}>Pan-India leader</strong>, showcasing his prowess in digital strategy and execution. To date, he has been honored
              with <strong style={{ color: '#D4AF37' }}>25 certificates and 15 trophies</strong> — a testament to his excellence and dedication across industries.
            </p>
          </div>
          <div className="about-image-wrap" data-reveal="right">
            <img className="about-image" src={PLACEHOLDER} alt="Mayank Kumar Dhiman" />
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
            <span className="award-number">25+</span>
            <span className="award-label">Certificates</span>
          </div>
          <div className="award-item">
            <span className="award-number">15+</span>
            <span className="award-label">Trophies</span>
          </div>
          <div className="award-item">
            <span className="award-number">16+</span>
            <span className="award-label">Years Experience</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
