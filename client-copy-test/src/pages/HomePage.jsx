import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PLACEHOLDER, PLACEHOLDER_WIDE, PROJECTS, SERVICES, EQUIPMENT, EXPERIENCE } from "../data";

function HomePage() {
  const heroRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", email: "", service: "Meta Ads", project: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const doubledProjects = [...PROJECTS, ...PROJECTS];

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "loading", message: "Sending your inquiry..." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus({ type: "success", message: "Thank you! We'll get back to you soon." });
      setFormData({ name: "", email: "", service: "Meta Ads", project: "" });
    } catch {
      setStatus({ type: "error", message: "Unable to submit. Please try again." });
    }
  }

  return (
    <>
      {/* ═══ HERO WITH BANNER ═══ */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-bg" />

        <div className="hero-name-behind">MAC Studio Hub</div>
        <div className="hero-content">
          <div className="hero-banner-showcase" data-reveal="scale">
            <div className="hero-banner-showcase-inner">
              <img className="hero-banner-img" src="/hero-banner.jpg" alt="MAC Studio Hub — Digital Marketing Agency" />
            </div>
          </div>
          <h1 className="hero-title-main" data-reveal>MAC Studio Hub</h1>
          <p className="hero-subtitle" data-reveal data-delay="1" style={{ marginTop: '15px' }}>16+ Years Industry Experience</p>
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <section className="marquee-section">
        <div className="marquee-track">
          <span>Meta Ads</span><span>•</span>
          <span>Google Ads</span><span>•</span>
          <span>Social Media</span><span>•</span>
          <span>Website Development</span><span>•</span>
          <span>Cinematic Shoots</span><span>•</span>
          <span>Lead Generation</span><span>•</span>
          <span>Podcast Production</span><span>•</span>
          <span>Graphics Design</span><span>•</span>
          <span>Meta Ads</span><span>•</span>
          <span>Google Ads</span><span>•</span>
          <span>Social Media</span><span>•</span>
          <span>Website Development</span><span>•</span>
          <span>Cinematic Shoots</span><span>•</span>
          <span>Lead Generation</span>
        </div>
      </section>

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
          <div className="about-image-container" data-reveal="right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="about-image-wrap" style={{ width: '100%' }}>
              <img className="about-image" src="/mayank.jpg" alt="Mayank Kumar Dhiman" />
            </div>
            <p style={{ marginTop: '1.2rem', color: 'var(--gold)', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.9rem' }}>Founder & CEO</p>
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

      {/* ═══ PROJECTS — VIDEO SHOWCASE ═══ */}
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Working Projects — Social Media</span>
          <h2 className="section-title">Our <span className="gold">Globally Acclaimed</span> Creations</h2>
        </div>
        <div className="reels-grid" data-reveal>
          {PROJECTS.filter(p => p.reel).map((proj) => (
            <a
              className="reel-card"
              key={proj.reel}
              href={`https://www.instagram.com/reel/${proj.reel}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="reel-thumb">
                <img src={proj.thumb} alt={proj.name} />
                <div className="reel-play">▶</div>
              </div>
              <div className="reel-info">
                <span className="reel-category">{proj.category}</span>
                <h3 className="reel-name">{proj.name}</h3>
                <p className="reel-desc">{proj.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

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

      {/* ═══ EXPERIENCE TIMELINE ═══ */}
      <section className="section section-darker">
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

      {/* ═══ WORKING SOFTWARE ═══ */}
      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Powered By</span>
          <h2 className="section-title">Our <span className="gold">Working Software</span></h2>
        </div>
        <div className="equipment-grid" data-reveal>
          {EQUIPMENT.map((eq) => (
            <div className="equipment-card" key={eq.name}>
              <img className="equipment-logo" src={eq.logo} alt={eq.name} />
              <span>{eq.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PHOTO GALLERY ═══ */}
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Gallery</span>
          <h2 className="section-title">Our <span className="gold">Work</span> in Action</h2>
        </div>
        <div className="photo-anim-grid" data-reveal>
          {["/work-1.jpg", "/work-2.jpg", "/work-3.jpg", "/work-4.jpg", "/work-7.jpg", "/work-6.jpg"].map((imgSrc, i) => (
            <div className="photo-anim-item" key={i}>
              <img src={imgSrc} alt={`Work sample ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* ═══ SECOND MARQUEE ═══ */}
      <section className="marquee-section">
        <div className="marquee-track">
          <span>Bridal Shoot</span><span>•</span>
          <span>6K Cinematic Video</span><span>•</span>
          <span>Song & Movie Shoot</span><span>•</span>
          <span>Netflix Webseries</span><span>•</span>
          <span>WhatsApp Business</span><span>•</span>
          <span>School ID Cards</span><span>•</span>
          <span>Podcast Shoot</span><span>•</span>
          <span>Bridal Shoot</span><span>•</span>
          <span>6K Cinematic Video</span><span>•</span>
          <span>Song & Movie Shoot</span><span>•</span>
          <span>Netflix Webseries</span>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Have a Project in <span className="gold">Mind?</span></h2>
        </div>
        <div className="contact-section">
          <div className="contact-layout">
            <div className="contact-info" data-reveal="left">
              <h2>Let's Create Something Extraordinary</h2>
              <p>
                Whether you need a brand-new social media presence, a cinematic video shoot,
                or a complete digital marketing strategy — we're here to deliver excellence.
              </p>
              <ul className="contact-details-list">
                <li>
                  <span className="icon">📍</span> Roorkee, Uttarakhand, India
                </li>
                <li>
                  <span className="icon">💬</span>
                  <a href="https://wa.me/919058200532?text=Hi%20MAC%20Studio%20Hub!%20I'm%20interested%20in%20your%20digital%20marketing%20and%20video%20production%20services.%20Can%20we%20discuss%20a%20project%3F" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                    +91 90582 00532
                  </a>
                </li>
                <li>
                  <span className="icon">✉️</span> macstudiohub@gmail.com
                </li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
              <label>
                Name
                <input name="name" onChange={(e) => setFormData(d => ({ ...d, name: e.target.value }))} placeholder="Your name" required type="text" value={formData.name} />
              </label>
              <label>
                Email
                <input name="email" onChange={(e) => setFormData(d => ({ ...d, email: e.target.value }))} placeholder="you@example.com" required type="email" value={formData.email} />
              </label>
              <label>
                Service
                <select name="service" onChange={(e) => setFormData(d => ({ ...d, service: e.target.value }))} value={formData.service}>
                  {SERVICES.map(s => (
                    <option key={s.name} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Project Details
                <textarea name="project" onChange={(e) => setFormData(d => ({ ...d, project: e.target.value }))} placeholder="Tell us about your vision..." required rows="4" value={formData.project} />
              </label>
              <button className="submit-btn" type="submit">
                {status.type === "loading" ? "Sending..." : "Send Message"}
              </button>
              {status.message && (
                <p className={`form-status ${status.type}`}>{status.message}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
