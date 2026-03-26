import { PROJECTS, PLACEHOLDER_WIDE } from "../data";

function ProjectsPage() {
  const doubledProjects = [...PROJECTS, ...PROJECTS];

  return (
    <>
      {/* ═══ PROJECTS CAROUSEL ═══ */}
      <section className="section section-darker">
        <div className="section-heading" data-reveal>
          <span className="section-eyebrow">Working Projects — Social Media</span>
          <h2 className="section-title">Our <span className="gold">Globally Acclaimed</span> Creations</h2>
        </div>
        <div className="projects-carousel" data-reveal>
          <div className="carousel-track">
            {doubledProjects.map((proj, idx) => (
              <div className="project-card" key={`${proj.name}-${idx}`}>
                <img className="project-card-image" src={proj.thumb || PLACEHOLDER_WIDE} alt={proj.name} />
                <div className="project-card-overlay">
                  <span className="project-label">{proj.category}</span>
                  <span className="project-name">{proj.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PHOTO ANIMATION GRID ═══ */}
      <section className="section section-dark">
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
    </>
  );
}

export default ProjectsPage;
