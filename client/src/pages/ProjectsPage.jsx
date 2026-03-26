import { useState, useEffect } from "react";
import { fetchJson } from "../lib/api";

function ProjectsPage() {
  const [siteData, setSiteData] = useState(null);

  useEffect(() => {
    fetchJson("/site-content").then(setSiteData).catch(console.error);
  }, []);

  if (!siteData) return <div className="loading-bar">Loading Projects...</div>;

  const portfolio = siteData.portfolio || [];
  const gallery = siteData.gallery || [];
  const doubledProjects = [...portfolio, ...portfolio];

  return (
    <>
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Working Projects</span>
          <h2 className="section-title">Our <span className="gold">Globally Acclaimed</span> Creations</h2>
        </div>
        <div className="projects-carousel" data-reveal>
          <div className="carousel-track">
            {doubledProjects.map((proj, idx) => (
              <div className="project-card" key={idx}>
                <img className="project-card-image" src={proj.thumb || "/placeholder-project.jpg"} alt={proj.title} />
                <div className="project-card-overlay">
                  <span className="project-label">{proj.format}</span>
                  <span className="project-name">{proj.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Gallery</span>
          <h2 className="section-title">Our <span className="gold">Work</span> in Action</h2>
        </div>
        <div className="photo-anim-grid" data-reveal>
          {gallery.map((imgSrc, i) => (
            <div className="photo-anim-item" key={i}>
              <img src={imgSrc} alt={`Work sample ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default ProjectsPage;
