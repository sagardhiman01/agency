import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { SERVICES } from "../data";

function Layout() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  /* Preloader — only on first load */
  useEffect(() => {
    const timer = setTimeout(() => setPreloaderVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileMenu(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  /* Scroll effects: nav + reveal */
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

  return (
    <>
      {/* ═══ PRELOADER ═══ */}
      <div className={`preloader ${preloaderVisible ? "" : "hidden"}`}>
        <div className="preloader-inner">
          <div className="preloader-logo">
            <img src="/logo.png" alt="MAC Studio Hub" className="preloader-logo-img" />
          </div>
          <p className="preloader-text">MAC Studio Hub</p>
        </div>
      </div>

      {/* ═══ SOCIAL SIDEBAR ═══ */}
      <aside className="social-sidebar">
        <a href="https://www.instagram.com/mac_studio_hub?igsh=MXdqeTBkN3UzN2Vz" target="_blank" rel="noreferrer" title="Instagram">IG</a>
        <a href="https://www.facebook.com/profile.php?id=61581111869713" target="_blank" rel="noreferrer" title="Facebook">FB</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn">IN</a>
        <a href="https://share.google/EYrh1fEUe5e1L5hMx" target="_blank" rel="noreferrer" title="Google">G</a>
      </aside>

      {/* ═══ NAVIGATION ═══ */}
      <nav className={`navbar ${navScrolled ? "scrolled" : ""}`}>
        <Link to="/" className="nav-brand">
          <div className="nav-logo">
            <img src="/logo.png" alt="MAC Studio Hub" className="nav-logo-img" />
          </div>
          <span className="nav-brand-text">MAC Studio Hub</span>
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

      {/* ═══ PAGE CONTENT ═══ */}
      <main>
        <Outlet />
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src="/logo.png" alt="MAC Studio Hub" className="footer-logo-img" />
            </div>
            <h3>MAC Studio Hub</h3>
            <p>
              Premium digital marketing, social media management, cinematic video production,
              and growth strategies for businesses across India.
            </p>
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
              <li><Link to="/services">Meta Ads</Link></li>
              <li><Link to="/services">Google Ads</Link></li>
              <li><Link to="/services">Website Design</Link></li>
              <li><Link to="/services">Video Production</Link></li>
              <li><Link to="/services">Lead Generation</Link></li>
              <li><Link to="/services">Social Media</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-contact-list">
              <li><span className="icon">📍</span> Roorkee, Uttarakhand, India</li>
              <li>
                <span className="icon">💬</span> 
                <a href="https://wa.me/919058200532?text=Hi%20MAC%20Studio%20Hub!%20I'm%20interested%20in%20your%20digital%20marketing%20and%20video%20production%20services.%20Can%20we%20discuss%20a%20project%3F" target="_blank" rel="noreferrer" className="whatsapp-link">
                  +91 90582 00532
                </a>
              </li>
              <li><span className="icon">✉️</span> macstudiohub@gmail.com</li>
              <li>⏰ 09:00 AM - 10:30 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-cta-wrap" data-reveal>
          <Link to="/contact" className="footer-cta-circle">Contact<br/>Us</Link>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MAC Studio Hub. All Rights Reserved. | Designed by Mayank Kumar Dhiman</p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
