import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { fetchJson } from "../lib/api";

function Layout() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [siteData, setSiteData] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setPreloaderVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetchJson("/site-content").then(setSiteData).catch(() => null);
  }, []);

  useEffect(() => {
    setMobileMenu(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observeRevealElements = () => {
      const elements = document.querySelectorAll("[data-reveal]");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      elements.forEach((el) => observer.observe(el));
      return observer;
    };

    const observer = observeRevealElements();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [preloaderVisible, location.pathname]);

  const brandName = siteData?.brand?.name || "MAC Studio Hub";
  const brandLogo = siteData?.brand?.logo || "/logo.png";
  const preloaderText = siteData?.brand?.preloaderText || brandName;

  const fallbackSocialLinks = [
    {
      label: "IG",
      title: "Instagram",
      url: "https://www.instagram.com/mac_studio_hub?igsh=MXdqeTBkN3UzN2Vz"
    },
    {
      label: "FB",
      title: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61581111869713"
    },
    {
      label: "IN",
      title: "LinkedIn",
      url: "https://linkedin.com"
    },
    {
      label: "G",
      title: "Google",
      url: "https://share.google/EYrh1fEUe5e1L5hMx"
    }
  ];

  const socialLinks = siteData?.socialLinks?.length ? siteData.socialLinks : fallbackSocialLinks;
  const contact = siteData?.contact || {};
  const services = siteData?.services || [];
  const footerServices = services.length
    ? services.slice(0, 6).map((service) => service.name)
    : ["Meta Ads", "Google Ads", "Website Design", "Video Production", "Lead Generation", "Social Media"];

  const footerDescription =
    siteData?.footer?.description ||
    "Premium digital marketing, social media management, cinematic video production, and growth strategies for businesses across India.";

  const footerCtaText = siteData?.footer?.ctaText || "Contact\nUs";
  const footerCtaLines = footerCtaText.split("\n");

  const footerCopyright =
    siteData?.footer?.copyright ||
    `© ${new Date().getFullYear()} ${brandName}. All Rights Reserved.`;

  const whatsappNumber = contact.whatsapp || "919058200532";
  const whatsappMessage = contact.whatsappMessage || "";
  const whatsappHref = whatsappMessage
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : `https://wa.me/${whatsappNumber}`;

  return (
    <>
      <div className={`preloader ${preloaderVisible ? "" : "hidden"}`}>
        <div className="preloader-inner">
          <div className="preloader-logo">
            <img src={brandLogo} alt={brandName} className="preloader-logo-img" />
          </div>
          <p className="preloader-text">{preloaderText}</p>
        </div>
      </div>

      <aside className="social-sidebar">
        {socialLinks
          .filter((link) => link?.url)
          .map((link, index) => (
            <a
              key={`${link.label || "SM"}-${index}`}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              title={link.title || link.label || "Social"}
            >
              {link.label || "SM"}
            </a>
          ))}
      </aside>

      <nav className={`navbar ${navScrolled ? "scrolled" : ""}`}>
        <Link to="/" className="nav-brand">
          <div className="nav-logo">
            <img src={brandLogo} alt={brandName} className="nav-logo-img" />
          </div>
          <span className="nav-brand-text">{brandName}</span>
        </Link>

        <ul className={`nav-links ${mobileMenu ? "mobile-open" : ""}`}>
          <li><Link to="/" onClick={() => setMobileMenu(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMobileMenu(false)}>About</Link></li>
          <li><Link to="/projects" onClick={() => setMobileMenu(false)}>Projects</Link></li>
          <li><Link to="/services" onClick={() => setMobileMenu(false)}>Services</Link></li>
          <li><Link to="/experience" onClick={() => setMobileMenu(false)}>Experience</Link></li>
          <li><Link to="/contact" onClick={() => setMobileMenu(false)}>Contact</Link></li>
        </ul>

        <Link className="nav-cta" to="/contact">Contact Us</Link>

        <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src={brandLogo} alt={brandName} className="footer-logo-img" />
            </div>
            <h3>{brandName}</h3>
            <p>{footerDescription}</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/experience">Experience</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              {footerServices.map((service) => (
                <li key={service}><Link to="/services">{service}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-contact-list">
              <li><span className="icon">📍</span> {contact.address || "Roorkee, Uttarakhand, India"}</li>
              <li>
                <span className="icon">💬</span>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="whatsapp-link">
                  {contact.phone || "+91 90582 00532"}
                </a>
              </li>
              <li><span className="icon">✉️</span> {contact.email || "macstudiohub@gmail.com"}</li>
              {contact.hours ? <li>⏰ {contact.hours}</li> : null}
            </ul>
          </div>
        </div>

        <div className="footer-cta-wrap" data-reveal>
          <Link to="/contact" className="footer-cta-circle">
            {footerCtaLines.map((line, index) => (
              <span key={`${line}-${index}`}>
                {line}
                {index < footerCtaLines.length - 1 ? <br /> : null}
              </span>
            ))}
          </Link>
        </div>

        <div className="footer-bottom">
          <p>{footerCopyright}</p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
