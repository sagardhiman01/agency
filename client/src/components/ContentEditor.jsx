import { useState, useEffect } from "react";
import { fetchJson } from "../lib/api";
import FileUpload from "./FileUpload";


export default function ContentEditor() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [mode, setMode] = useState("form");
  const [jsonValue, setJsonValue] = useState("");
  const [activeSiteTab, setActiveSiteTab] = useState("brand");

  useEffect(() => {
    loadContent();
  }, []);

  async function loadContent() {
    setLoading(true);
    try {
      const data = await fetchJson("/admin/content");
      setContent(data);
      setJsonValue(JSON.stringify(data, null, 2));
    } catch (err) {
      setError(err.message || "Failed to load content.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setMsg("");
    setError("");
    try {
      const finalContent = mode === "json" ? JSON.parse(jsonValue) : content;
      await fetchJson("/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalContent)
      });
      setContent(finalContent);
      setJsonValue(JSON.stringify(finalContent, null, 2));
      setMsg("Content saved successfully!");
      setTimeout(() => setMsg(""), 3000);
    } catch (err) {
      setError(err.message || "Failed to save content. Check JSON syntax if in JSON mode.");
    } finally {
      setSaving(false);
    }
  }

  const updateList = (path, index, field, value) => {
    const newContent = { ...content };
    if (field === null) {
      newContent[path][index] = value;
    } else {
      newContent[path][index][field] = value;
    }
    setContent(newContent);
  };

  const addListItem = (path, defaultObj) => {
    const newContent = { ...content };
    newContent[path] = [...(newContent[path] || []), defaultObj];
    setContent(newContent);
  };

  const removeListItem = (path, index) => {
    const newContent = { ...content };
    newContent[path] = newContent[path].filter((_, i) => i !== index);
    setContent(newContent);
  };

  const updateBioLine = (index, value) => {
    const bio = [...(content.about?.bio || [])];
    bio[index] = value;
    setContent({
      ...content,
      about: {
        ...content.about,
        bio
      }
    });
  };

  const addBioLine = () => {
    const bio = [...(content.about?.bio || []), "New bio paragraph..."];
    setContent({
      ...content,
      about: {
        ...content.about,
        bio
      }
    });
  };

  const removeBioLine = (index) => {
    const bio = (content.about?.bio || []).filter((_, i) => i !== index);
    setContent({
      ...content,
      about: {
        ...content.about,
        bio
      }
    });
  };

  const updateSocialLink = (index, field, value) => {
    const links = [...(content.socialLinks || [])];
    links[index] = {
      ...links[index],
      [field]: value
    };
    setContent({
      ...content,
      socialLinks: links
    });
  };

  const addSocialLink = () => {
    const links = [...(content.socialLinks || []), { label: "SM", title: "Social", url: "https://" }];
    setContent({
      ...content,
      socialLinks: links
    });
  };

  const removeSocialLink = (index) => {
    const links = (content.socialLinks || []).filter((_, i) => i !== index);
    setContent({
      ...content,
      socialLinks: links
    });
  };

  if (loading) return <div className="admin-loading">Loading content engine...</div>;
  if (!content) return <div className="admin-error">Error: {error}</div>;

  return (
    <div className="content-editor">
      <div className="admin-toolbar">
        <div>
          <p className="eyebrow">Website Customization</p>
          <h2>Full Website Editor</h2>
        </div>
        <div className="admin-actions">
          {msg && <span className="status-msg success">{msg}</span>}
          {error && <span className="status-msg error">{error}</span>}
          <button className="secondary-button" onClick={() => setMode(mode === "form" ? "json" : "form")}>
            {mode === "form" ? "JSON Mode" : "Form Mode"}
          </button>
          <button className="primary-button" onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {mode === "json" ? (
        <div className="json-editor-wrap fade-in">
          <textarea
            className="json-textarea"
            value={jsonValue}
            onChange={(e) => setJsonValue(e.target.value)}
            spellCheck="false"
          />
        </div>
      ) : (
        <div className="fade-in">
          <div className="editor-tabs">
            <button className={`editor-tab-btn ${activeSiteTab === 'brand' ? 'active' : ''}`} onClick={() => setActiveSiteTab('brand')}>Brand & Logo</button>
            <button className={`editor-tab-btn ${activeSiteTab === 'contact' ? 'active' : ''}`} onClick={() => setActiveSiteTab('contact')}>Contact Info</button>
            <button className={`editor-tab-btn ${activeSiteTab === 'services' ? 'active' : ''}`} onClick={() => setActiveSiteTab('services')}>Services</button>
            <button className={`editor-tab-btn ${activeSiteTab === 'portfolio' ? 'active' : ''}`} onClick={() => setActiveSiteTab('portfolio')}>Portfolio / Reels</button>
            <button className={`editor-tab-btn ${activeSiteTab === 'about' ? 'active' : ''}`} onClick={() => setActiveSiteTab('about')}>Founder & Bio</button>
            <button className={`editor-tab-btn ${activeSiteTab === 'marquee' ? 'active' : ''}`} onClick={() => setActiveSiteTab('marquee')}>Marquee & Footer</button>
          </div>

          <div className="editor-masonry">
            {activeSiteTab === 'brand' && (
              <>
          {/* BRAND & HERO */}
          <section className="admin-card">
            <div className="card-header">
              <h3>Brand & Hero</h3>
            </div>
            <div className="form-group">
              <label>Studio Name</label>
              <input
                type="text"
                value={content.brand?.name || ""}
                onChange={(e) =>
                  setContent({ ...content, brand: { ...content.brand, name: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Hero Tagline</label>
              <textarea
                value={content.brand?.tagline || ""}
                onChange={(e) =>
                  setContent({ ...content, brand: { ...content.brand, tagline: e.target.value } })
                }
              />
            </div>
            <div className="form-group">
              <label>Logo URL</label>
              <div className="input-with-upload">
                <input
                  type="text"
                  value={content.brand?.logo || ""}
                  onChange={(e) =>
                    setContent({ ...content, brand: { ...content.brand, logo: e.target.value } })
                  }
                />
                <FileUpload onUpload={(url) => setContent({ ...content, brand: { ...content.brand, logo: url } })} />
              </div>
              {content.brand?.logo && (
                <div className="admin-img-preview">
                  <img src={content.brand.logo} alt="Logo preview" />
                </div>
              )}
            </div>
            <div className="form-group">
              <label>Hero Banner Image URL</label>
              <div className="input-with-upload">
                <input
                  type="text"
                  value={content.brand?.heroImage || ""}
                  onChange={(e) =>
                    setContent({ ...content, brand: { ...content.brand, heroImage: e.target.value } })
                  }
                />
                <FileUpload onUpload={(url) => setContent({ ...content, brand: { ...content.brand, heroImage: url } })} />
              </div>
              {content.brand?.heroImage && (
                <div className="admin-img-preview wide">
                  <img src={content.brand.heroImage} alt="Hero banner preview" />
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Preloader Text</label>
              <input
                type="text"
                value={content.brand?.preloaderText || ""}
                onChange={(e) =>
                  setContent({ ...content, brand: { ...content.brand, preloaderText: e.target.value } })
                }
              />
            </div>
          </section>

          {/* SOCIAL LINKS */}
          <section className="admin-card">
            <div className="card-header">
              <h3>Social Links</h3>
              <button className="add-btn" onClick={addSocialLink}>+</button>
            </div>
            <div className="timeline-editor-list">
              {(content.socialLinks || []).map((item, idx) => (
                <div
                  key={idx}
                  className="timeline-edit-row"
                  style={{ gridTemplateColumns: "1fr 2fr auto" }}
                >
                  <input
                    type="text"
                    placeholder="Label"
                    value={item.label || ""}
                    onChange={(e) => updateSocialLink(idx, "label", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="URL"
                    value={item.url || ""}
                    onChange={(e) => updateSocialLink(idx, "url", e.target.value)}
                  />
                  <button className="icon-del" onClick={() => removeSocialLink(idx)}>Ã—</button>
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'about' && (
              <>
          <section className="admin-card">
            <div className="card-header">
              <h3>Founder Details</h3>
            </div>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={content.about?.founderName || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, founderName: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input
                type="text"
                value={content.about?.founderRole || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, founderRole: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Profile Image URL</label>
              <div className="input-with-upload">
                <input
                  type="text"
                  value={content.about?.founderImage || ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, founderImage: e.target.value }
                    })
                  }
                />
                <FileUpload onUpload={(url) => setContent({ ...content, about: { ...content.about, founderImage: url } })} />
              </div>
              {content.about?.founderImage && (
                <div className="admin-img-preview">
                  <img src={content.about.founderImage} alt="Founder preview" />
                </div>
              )}
            </div>

            <div className="stat-edit-row">
              <div className="field">
                <label>Exp Years</label>
                <input
                  type="text"
                  value={content.about?.experienceYears || ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, experienceYears: e.target.value }
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Certs</label>
                <input
                  type="text"
                  value={content.about?.certificates || ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, certificates: e.target.value }
                    })
                  }
                />
              </div>
              <div className="field">
                <label>Trophies</label>
                <input
                  type="text"
                  value={content.about?.trophies || ""}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, trophies: e.target.value }
                    })
                  }
                />
              </div>
            </div>
            <div className="card-header" style={{ marginTop: "1.5rem" }}>
              <h4>Bio Paragraphs</h4>
              <button className="add-btn" onClick={addBioLine}>+</button>
            </div>
            <div className="timeline-editor-list">
              {(content.about?.bio || []).map((line, idx) => (
                <div
                  key={idx}
                  className="timeline-edit-row"
                  style={{ gridTemplateColumns: "1fr auto" }}
                >
                  <textarea
                    rows="3"
                    value={line}
                    onChange={(e) => updateBioLine(idx, e.target.value)}
                  />
                  <button className="icon-del" onClick={() => removeBioLine(idx)}>Ã—</button>
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'contact' && (
              <>
          <section className="admin-card">
            <div className="card-header">
              <h3>Contact Details</h3>
            </div>
            <div className="form-group">
              <label>Contact Heading</label>
              <input
                type="text"
                value={content.contact?.heading || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, heading: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Contact Description</label>
              <textarea
                value={content.contact?.description || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, description: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Location / Address</label>
              <input
                type="text"
                value={content.contact?.address || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, address: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Display Phone</label>
              <input
                type="text"
                value={content.contact?.phone || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, phone: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>WhatsApp Number (Digits only)</label>
              <input
                type="text"
                value={content.contact?.whatsapp || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, whatsapp: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>WhatsApp Prefill Message</label>
              <textarea
                value={content.contact?.whatsappMessage || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, whatsappMessage: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={content.contact?.email || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, email: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Business Hours</label>
              <input
                type="text"
                value={content.contact?.hours || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    contact: { ...content.contact, hours: e.target.value }
                  })
                }
              />
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'marquee' && (
              <>
          <section className="admin-card">
            <div className="card-header">
              <h3>Footer</h3>
            </div>
            <div className="form-group">
              <label>Footer Description</label>
              <textarea
                value={content.footer?.description || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    footer: { ...content.footer, description: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Footer CTA Text (use new line for break)</label>
              <textarea
                rows="2"
                value={content.footer?.ctaText || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    footer: { ...content.footer, ctaText: e.target.value }
                  })
                }
              />
            </div>
            <div className="form-group">
              <label>Footer Copyright</label>
              <input
                type="text"
                value={content.footer?.copyright || ""}
                onChange={(e) =>
                  setContent({
                    ...content,
                    footer: { ...content.footer, copyright: e.target.value }
                  })
                }
              />
            </div>
          </section>

          {/* MARQUEE TEXT */}
          <section className="admin-card">
            <div className="card-header">
              <h3>Marquee Items</h3>
              <button className="add-btn" onClick={() => addListItem("marquee", "New Service")}>+</button>
            </div>
            <div className="tag-editor">
              {(content.marquee || []).map((item, idx) => (
                <div key={idx} className="tag-input-wrap">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateList("marquee", idx, null, e.target.value)}
                  />
                  <button onClick={() => removeListItem("marquee", idx)}>Ã—</button>
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'services' && (
              <>
          <section className="admin-card full-width">
            <div className="card-header">
              <h3>Services</h3>
              <button
                className="add-btn"
                onClick={() => addListItem("services", { icon: "★", name: "New Service", description: "Service details..." })}
              >
                Add Service
              </button>
            </div>
            <div className="services-editor-list">
              {(content.services || []).map((svc, idx) => (
                <div key={idx} className="service-edit-box">
                  <button className="delete-btn" onClick={() => removeListItem("services", idx)}>Remove</button>
                  <div className="row">
                    <input
                      type="text"
                      className="icon-input"
                      value={svc.icon || ""}
                      onChange={(e) => updateList("services", idx, "icon", e.target.value)}
                      placeholder="Icon"
                    />
                    <input
                      type="text"
                      className="title-input"
                      value={svc.name || ""}
                      onChange={(e) => updateList("services", idx, "name", e.target.value)}
                    />
                  </div>
                  <textarea
                    value={svc.description || ""}
                    onChange={(e) => updateList("services", idx, "description", e.target.value)}
                  />
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'portfolio' && (
              <>
          <section className="admin-card full-width">
            <div className="card-header">
              <h3>Portfolio (Insta Reels / Videos)</h3>
              <button
                className="add-btn"
                onClick={() =>
                  addListItem("portfolio", {
                    title: "New Project",
                    format: "Vertical",
                    videoUrl: "",
                    thumb: "",
                    description: ""
                  })
                }
              >
                Add Project
              </button>
            </div>
            <div className="portfolio-editor-list">
              {(content.portfolio || []).map((item, idx) => (
                <div key={idx} className="portfolio-edit-box">
                  <button className="delete-btn" onClick={() => removeListItem("portfolio", idx)}>Remove</button>
                  {item.thumb && (
                    <div className="admin-img-preview wide">
                      <img src={item.thumb} alt={item.title || 'Thumbnail'} />
                    </div>
                  )}
                  <div className="row">
                    <div className="field">
                      <label>Title</label>
                      <input
                        type="text"
                        value={item.title || ""}
                        onChange={(e) => updateList("portfolio", idx, "title", e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label>Format</label>
                      <input
                        type="text"
                        value={item.format || ""}
                        onChange={(e) => updateList("portfolio", idx, "format", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="field">
                      <label>Video URL / Reel ID</label>
                      <input
                        type="text"
                        value={item.videoUrl || ""}
                        onChange={(e) => updateList("portfolio", idx, "videoUrl", e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label>Thumbnail Path</label>
                      <div className="input-with-upload">
                        <input
                          type="text"
                          value={item.thumb || ""}
                          onChange={(e) => updateList("portfolio", idx, "thumb", e.target.value)}
                        />
                        <FileUpload onUpload={(url) => updateList("portfolio", idx, "thumb", url)} />
                      </div>
                    </div>
                  </div>

                  <textarea
                    placeholder="Brief description"
                    value={item.description || ""}
                    onChange={(e) => updateList("portfolio", idx, "description", e.target.value)}
                  />
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'about' && (
              <>
          <section className="admin-card full-width">
            <div className="card-header">
              <h3>Career Timeline</h3>
              <button
                className="add-btn"
                onClick={() => addListItem("experience", { company: "Company", role: "Role", desc: "Details..." })}
              >
                Add Life Event
              </button>
            </div>
            <div className="timeline-editor-list">
              {(content.experience || []).map((item, idx) => (
                <div key={idx} className="timeline-edit-row">
                  <input
                    type="text"
                    placeholder="Company/Award"
                    value={item.company || ""}
                    onChange={(e) => updateList("experience", idx, "company", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Title/Role"
                    value={item.role || ""}
                    onChange={(e) => updateList("experience", idx, "role", e.target.value)}
                  />
                  <textarea
                    placeholder="Short description"
                    value={item.desc || ""}
                    onChange={(e) => updateList("experience", idx, "desc", e.target.value)}
                  />
                  <button className="icon-del" onClick={() => removeListItem("experience", idx)}>Ã—</button>
                </div>
              ))}
            </div>
          </section>
          </>
            )}

            {activeSiteTab === 'portfolio' && (
              <>
          <section className="admin-card">
            <div className="card-header">
              <h3>Photo Gallery</h3>
              <button className="add-btn" onClick={() => addListItem("gallery", "/work-1.jpg")}>+</button>
            </div>
            <div className="gallery-grid-editor">
              {(content.gallery || []).map((img, idx) => (
                <div key={idx} className="gallery-card-editor">
                  <div className="gallery-card-preview">
                    <img src={img} alt={`Gallery ${idx + 1}`} />
                    <button className="gallery-remove-btn" onClick={() => removeListItem("gallery", idx)}>✕</button>
                  </div>
                  <div className="gallery-card-controls">
                    <input
                      type="text"
                      value={img}
                      onChange={(e) => updateList("gallery", idx, null, e.target.value)}
                      placeholder="Image path or URL"
                    />
                    <FileUpload onUpload={(url) => updateList("gallery", idx, null, url)} label="Replace" />
                  </div>
                </div>
              ))}
            </div>

          </section>
          </>
            )}

            {activeSiteTab === 'services' && (
              <>
          <section className="admin-card">
            <div className="card-header">
              <h3>Software & Gear</h3>
              <button
                className="add-btn"
                onClick={() => addListItem("equipment", { name: "New Tool", logo: "" })}
              >
                +
              </button>
            </div>
            <div className="timeline-editor-list">
              {(content.equipment || []).map((item, idx) => (
                <div
                  key={idx}
                  className="timeline-edit-row"
                  style={{ gridTemplateColumns: "1fr 2fr auto" }}
                >
                  <input
                    type="text"
                    placeholder="Tool Name"
                    value={item.name || ""}
                    onChange={(e) => updateList("equipment", idx, "name", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Logo URL (SVG/PNG)"
                    value={item.logo || ""}
                    onChange={(e) => updateList("equipment", idx, "logo", e.target.value)}
                  />
                  <button className="icon-del" onClick={() => removeListItem("equipment", idx)}>Ã—</button>
                </div>
              ))}
            </div>
          </section>
          </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
