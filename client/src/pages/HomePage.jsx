import { useRef, useState, useEffect } from "react";
import { fetchJson } from "../lib/api";
import { PLACEHOLDER } from "../data";

function HomePage() {
  const heroRef = useRef(null);
  const [siteData, setSiteData] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", service: "Meta Ads", project: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });

  useEffect(() => {
    fetchJson("/site-content")
      .then(setSiteData)
      .catch((err) => console.error("Failed to fetch site content:", err));
  }, []);

  useEffect(() => {
    if (!siteData?.services?.length) return;
    setFormData((current) => {
      const isValid = siteData.services.some((service) => service.name === current.service);
      if (isValid) return current;
      return { ...current, service: siteData.services[0].name };
    });
  }, [siteData?.services]);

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

  const brandName = siteData?.brand?.name || "MAC Studio Hub";
  const tagline = siteData?.brand?.tagline || "16+ Years Industry Experience";
  const heroImage = siteData?.brand?.heroImage || "/hero-banner.jpg";
  const marqueeItems = siteData?.marquee || [
    "Meta Ads",
    "Google Ads",
    "Social Media",
    "Website Development",
    "Cinematic Shoots",
    "Lead Generation"
  ];
  const aboutBio = siteData?.about?.bio || [
    "With over 16 years of diverse industry experience...",
    "Currently leading as a top performer..."
  ];
  const experienceList = siteData?.experience || [];
  const serviceList = siteData?.services || [];
  const serviceOptions = serviceList.length ? serviceList : [{ name: "General Inquiry" }];
  const portfolioList = siteData?.portfolio || [];

  const contact = siteData?.contact || {};
  const contactHeading = contact.heading || "Let's Create Something Extraordinary";
  const contactDescription =
    contact.description ||
    "Whether you need a brand-new social media presence, a cinematic video shoot, or a complete digital marketing strategy - we're here to deliver excellence.";
  const whatsappNumber = contact.whatsapp || "919058200532";
  const whatsappMessage = contact.whatsappMessage || "";
  const whatsappHref = whatsappMessage
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : `https://wa.me/${whatsappNumber}`;

  return (
    <>
      <section className="hero-section" ref={heroRef}>
        <div className="hero-bg" />
        <div className="hero-name-behind">{brandName}</div>
        <div className="hero-content">
          <div className="hero-banner-showcase" data-reveal="scale">
            <div className="hero-banner-showcase-inner">
              <img className="hero-banner-img" src={heroImage} alt={`${brandName} - Digital Marketing`} />
            </div>
          </div>
          <h1 className="hero-title-main" data-reveal>{brandName}</h1>
          <p className="hero-subtitle" data-reveal data-delay="1" style={{ marginTop: "15px" }}>{tagline}</p>
        </div>
      </section>

      <section className="marquee-section">
        <div className="marquee-track">
          {marqueeItems.concat(marqueeItems).map((item, i) => (
            <span key={i}>{item} <small>•</small> </span>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="about-section">
          <div className="about-content" data-reveal="left">
            <span className="section-eyebrow">The Man Behind {brandName}</span>
            <h2>{siteData?.about?.founderName || "Mayank Kumar Dhiman"}</h2>
            {aboutBio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="about-image-container" data-reveal="right" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="about-image-wrap" style={{ width: "100%" }}>
              <img
                className="about-image"
                src={siteData?.about?.founderImage || "/mayank.jpg"}
                alt={siteData?.about?.founderName}
              />
            </div>
            <p
              style={{
                marginTop: "1.2rem",
                color: "var(--gold)",
                fontWeight: "600",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontSize: "0.9rem"
              }}
            >
              {siteData?.about?.founderRole || "Founder & CEO"}
            </p>
          </div>
        </div>
      </section>

      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Awards & Recognitions</span>
          <h2 className="section-title">A Legacy of <span className="gold">Excellence</span></h2>
        </div>
        <div className="awards-row" data-reveal data-delay="2">
          <div className="award-item">
            <span className="award-number">{siteData?.about?.certificates || "25+"}</span>
            <span className="award-label">Certificates</span>
          </div>
          <div className="award-item">
            <span className="award-number">{siteData?.about?.trophies || "15+"}</span>
            <span className="award-label">Trophies</span>
          </div>
          <div className="award-item">
            <span className="award-number">{siteData?.about?.experienceYears || "16+"}</span>
            <span className="award-label">Years Experience</span>
          </div>
        </div>
      </section>

      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Working Projects</span>
          <h2 className="section-title">Our <span className="gold">Globally Acclaimed</span> Creations</h2>
        </div>
        <div className="reels-grid" data-reveal>
          {portfolioList.map((proj, idx) => (
            <a
              className="reel-card"
              key={idx}
              href={proj.videoUrl ? (proj.videoUrl.startsWith("http") ? proj.videoUrl : `https://www.instagram.com/reel/${proj.videoUrl}/`) : "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="reel-thumb">
                <img src={proj.thumb || PLACEHOLDER} alt={proj.title} />
                <div className="reel-play">▶</div>
              </div>
              <div className="reel-info">
                <span className="reel-category">{proj.format}</span>
                <h3 className="reel-name">{proj.title}</h3>
                <p className="reel-desc">{proj.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">What We Offer</span>
          <h2 className="section-title">Our <span className="gold">Services</span></h2>
        </div>
        <div className="services-grid">
          {serviceList.map((svc, idx) => (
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
          <span className="section-eyebrow">Professional Journey</span>
          <h2 className="section-title">Career <span className="gold">Timeline</span></h2>
        </div>
        <div className="timeline-grid">
          {experienceList.map((item, idx) => (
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

      <section className="section section-dark">
        <div className="contact-section">
          <div className="contact-layout">
            <div className="contact-info" data-reveal="left">
              <h2>{contactHeading}</h2>
              <p>{contactDescription}</p>
              <ul className="contact-details-list">
                <li><span className="icon">📍</span> {contact.address || "Roorkee, Uttarakhand"}</li>
                <li>
                  <span className="icon">💬</span>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                    {contact.phone || "+91 90582 00532"}
                  </a>
                </li>
                <li><span className="icon">✉️</span> {contact.email || "macstudiohub@gmail.com"}</li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
              <label>Name
                <input name="name" onChange={(e) => setFormData(d => ({ ...d, name: e.target.value }))} placeholder="Your name" required type="text" value={formData.name} />
              </label>
              <label>Email
                <input name="email" onChange={(e) => setFormData(d => ({ ...d, email: e.target.value }))} placeholder="you@example.com" required type="email" value={formData.email} />
              </label>
              <label>Service
                <select name="service" onChange={(e) => setFormData(d => ({ ...d, service: e.target.value }))} value={formData.service}>
                  {serviceOptions.map((s, i) => (
                    <option key={i} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </label>
              <label>Project Details
                <textarea name="project" onChange={(e) => setFormData(d => ({ ...d, project: e.target.value }))} placeholder="Tell us about your vision..." required rows="4" value={formData.project} />
              </label>
              <button className="submit-btn" type="submit">{status.type === "loading" ? "Sending..." : "Send Message"}</button>
              {status.message && <p className={`form-status ${status.type}`}>{status.message}</p>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
