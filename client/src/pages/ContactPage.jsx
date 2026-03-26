import { useEffect, useState } from "react";
import { fetchJson } from "../lib/api";

function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", service: "Meta Ads", project: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    fetchJson("/site-content").then(setSiteData).catch(() => null);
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

  const services = siteData?.services || [];
  const serviceOptions = services.length ? services : [{ name: "General Inquiry" }];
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
    <section className="section section-dark">
      <div className="section-heading" data-reveal>
        <span className="section-eyebrow">Get In Touch</span>
        <h2 className="section-title">Have a Project in <span className="gold">Mind?</span></h2>
      </div>
      <div className="contact-section">
        <div className="contact-layout">
          <div className="contact-info" data-reveal="left">
            <h2>{contactHeading}</h2>
            <p>{contactDescription}</p>
            <ul className="contact-details-list">
              <li><span className="icon">📍</span> {contact.address || "Roorkee, Uttarakhand, India"}</li>
              <li>
                <span className="icon">💬</span>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="whatsapp-link">
                  {contact.phone || "+91 90582 00532"}
                </a>
              </li>
              <li><span className="icon">✉️</span> {contact.email || "macstudiohub@gmail.com"}</li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
            <label>
              Name
              <input
                name="name"
                onChange={(e) => setFormData(d => ({ ...d, name: e.target.value }))}
                placeholder="Your name"
                required
                type="text"
                value={formData.name}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                onChange={(e) => setFormData(d => ({ ...d, email: e.target.value }))}
                placeholder="you@example.com"
                required
                type="email"
                value={formData.email}
              />
            </label>
            <label>
              Service
              <select
                name="service"
                onChange={(e) => setFormData(d => ({ ...d, service: e.target.value }))}
                value={formData.service}
              >
                {serviceOptions.map((s) => (
                  <option key={s.name} value={s.name}>{s.name}</option>
                ))}
              </select>
            </label>
            <label>
              Project Details
              <textarea
                name="project"
                onChange={(e) => setFormData(d => ({ ...d, project: e.target.value }))}
                placeholder="Tell us about your vision..."
                required
                rows="4"
                value={formData.project}
              />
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
  );
}

export default ContactPage;
