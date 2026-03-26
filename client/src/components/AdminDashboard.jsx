import { useEffect, useState } from "react";
import { fetchJson } from "../lib/api";
import ContentEditor from "./ContentEditor";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

function AdminDashboard() {
  const [authState, setAuthState] = useState({
    checked: false,
    authenticated: false
  });
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [summary, setSummary] = useState(null);
  const [leads, setLeads] = useState([]);
  const [systemStatus, setSystemStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("leads"); // 'leads' or 'content'

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authState.authenticated) {
      loadAdminData();
    }
  }, [authState.authenticated]);

  async function checkSession() {
    try {
      const payload = await fetchJson("/auth/session");

      if (payload.authenticated && payload.role === "admin") {
        setAuthState({
          checked: true,
          authenticated: true,
          user: payload.user
        });
        return;
      }
    } catch (_error) {
      // Session absent is a valid state.
    }

    setAuthState({
      checked: true,
      authenticated: false
    });
  }

  async function loadAdminData() {
    setLoading(true);
    setError("");

    try {
      const [summaryPayload, leadsPayload, statusPayload] = await Promise.all([
        fetchJson("/admin/summary"),
        fetchJson("/admin/leads"),
        fetchJson("/admin/system-status")
      ]);

      setSummary(summaryPayload);
      setLeads(leadsPayload.items || []);
      setSystemStatus(statusPayload);
    } catch (requestError) {
      if (/Authentication|required|Access denied/i.test(requestError.message || "")) {
        setAuthState({
          checked: true,
          authenticated: false
        });
      }

      setError(requestError.message || "Unable to load admin data.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignIn(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = await fetchJson("/auth/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
      });

      setAuthState({
        checked: true,
        authenticated: true,
        user: payload.user
      });
      setCredentials({
        username: "",
        password: ""
      });
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    await fetchJson("/auth/logout", {
      method: "POST"
    }).catch(() => null);

    setSummary(null);
    setLeads([]);
    setSystemStatus(null);
    setAuthState({
      checked: true,
      authenticated: false
    });
  }

  const serviceRows = summary?.services
    ? Object.entries(summary.services)
        .map(([name, count]) => ({ name, count }))
        .sort((left, right) => right.count - left.count)
    : [];

  const statusItems = [
    {
      label: "Storage",
      value: systemStatus?.storage || "unknown",
      active: systemStatus?.storage === "mysql"
    },
    {
      label: "Email",
      value: systemStatus?.integrations?.email ? "configured" : "not configured",
      active: Boolean(systemStatus?.integrations?.email)
    },
    {
      label: "WhatsApp",
      value: systemStatus?.integrations?.whatsapp ? "configured" : "not configured",
      active: Boolean(systemStatus?.integrations?.whatsapp)
    },
    {
      label: "CRM",
      value: systemStatus?.integrations?.crm ? "configured" : "not configured",
      active: Boolean(systemStatus?.integrations?.crm)
    }
  ];

  return (
    <div className="admin-shell">
      {!authState.checked ? (
        <div className="admin-login-wrap">
          <section className="admin-card admin-login-card">
            <p className="form-status loading">Checking admin session...</p>
          </section>
        </div>
      ) : !authState.authenticated ? (
        <div className="admin-login-wrap">
          <section className="admin-card admin-login-card">
            <div>
              <p className="eyebrow">Protected access</p>
              <h2 className="admin-title" style={{ marginBottom: "10px" }}>Admin login</h2>
              <p className="admin-copy" style={{ color: "var(--white-dim)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                Use the server-side admin username and password. Session is stored
                in a secure cookie after login.
              </p>
            </div>

            <form className="admin-form" onSubmit={handleSignIn}>
              <label>
                Username
                <input
                  onChange={(event) =>
                    setCredentials((current) => ({
                      ...current,
                      username: event.target.value
                    }))
                  }
                  placeholder="Admin username"
                  type="text"
                  value={credentials.username}
                />
              </label>

              <label>
                Password
                <input
                  onChange={(event) =>
                    setCredentials((current) => ({
                      ...current,
                      password: event.target.value
                    }))
                  }
                  placeholder="Admin password"
                  type="password"
                  value={credentials.password}
                />
              </label>

              <button className="submit-btn" type="submit" style={{ marginTop: "10px" }}>
                {loading ? "Signing in..." : "Sign In"}
              </button>

              {error ? <p className="form-status error" style={{ marginTop: "14px" }}>{error}</p> : null}
            </form>
          </section>
        </div>
      ) : (
        <>
          <aside className="admin-sidebar">
            <div className="admin-sidebar-header">
              <span className="eyebrow">MAC Studio</span>
              <h2>Admin Panel</h2>
            </div>
            
            <nav className="admin-nav">
              <button 
                className={`admin-nav-item ${activeTab === 'leads' ? 'active' : ''}`}
                onClick={() => setActiveTab('leads')}
              >
                📊 Dashboard & Leads
              </button>
              <button 
                className={`admin-nav-item ${activeTab === 'content' ? 'active' : ''}`}
                onClick={() => setActiveTab('content')}
              >
                ✏️ Edit Website Content
              </button>
              <a href="/" className="admin-nav-item">
                🌐 View Live Site
              </a>
              
              <button className="admin-nav-item logout" onClick={handleSignOut} type="button">
                🚪 Sign Out
              </button>
            </nav>
          </aside>

          <main className="admin-content-area">
            {activeTab === 'leads' ? (
              <div className="fade-in">
                <header className="admin-topbar">
                  <div>
                    <p className="eyebrow">Overview</p>
                    <h1 className="admin-title">Lead Command Center</h1>
                  </div>
                  <button className="nav-cta" onClick={loadAdminData} type="button">
                    Refresh Data
                  </button>
                </header>

                {error ? <p className="form-status error" style={{ marginBottom: "20px" }}>{error}</p> : null}
                {loading && leads.length === 0 ? <p className="form-status loading" style={{ marginBottom: "20px" }}>Loading dashboard...</p> : null}

                <section className="admin-grid">
                  <article className="admin-card mini-stat">
                    <span>Total leads</span>
                    <strong>{summary?.total ?? 0}</strong>
                  </article>
                  <article className="admin-card mini-stat">
                    <span>Top service</span>
                    <strong>{serviceRows[0]?.name || "No data"}</strong>
                  </article>
                  <article className="admin-card mini-stat">
                    <span>Lead storage</span>
                    <strong>{systemStatus?.storage || "unknown"}</strong>
                  </article>
                  <article className="admin-card mini-stat">
                    <span>Integrations live</span>
                    <strong>{statusItems.filter((item) => item.active).length}/4</strong>
                  </article>
                </section>

                <section className="admin-columns">
                  <article className="admin-card">
                    <p className="eyebrow">Service demand</p>
                    <h2 style={{ fontFamily: "Playfair Display", fontSize: "1.5rem", color: "var(--gold)", marginBottom: "20px" }}>Lead summary</h2>
                    <div className="summary-list">
                      {serviceRows.length ? (
                        serviceRows.map((item) => (
                          <div className="summary-row" key={item.name}>
                            <span style={{ color: "var(--white-muted)", fontSize: "0.9rem" }}>{item.name}</span>
                            <strong style={{ color: "var(--white)", fontSize: "1.1rem" }}>{item.count}</strong>
                          </div>
                        ))
                      ) : (
                        <p className="admin-copy">No lead summary available yet.</p>
                      )}
                    </div>
                  </article>

                  <article className="admin-card">
                    <p className="eyebrow">Recent leads</p>
                    <h2 style={{ fontFamily: "Playfair Display", fontSize: "1.5rem", color: "var(--gold)", marginBottom: "20px" }}>Latest activity</h2>
                    <div className="summary-list">
                      {summary?.recent?.length ? (
                        summary.recent.map((lead) => (
                          <div className="recent-card" key={lead.id}>
                            <strong>{lead.name}</strong>
                            <span>{lead.service}</span>
                            <em>{formatDate(lead.receivedAt)}</em>
                          </div>
                        ))
                      ) : (
                        <p className="admin-copy" style={{ color: "var(--white-dim)" }}>No recent leads available.</p>
                      )}
                    </div>
                  </article>
                </section>

                <section className="admin-card">
                  <div className="admin-toolbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                    <div>
                      <p className="eyebrow">Lead inbox</p>
                      <h2 style={{ fontFamily: "Playfair Display", fontSize: "1.8rem", color: "var(--white)" }}>All inquiries</h2>
                    </div>
                    <span className="status-chip status-ok">{leads.length} records</span>
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Service</th>
                          <th>Email</th>
                          <th>Status</th>
                          <th>Received</th>
                          <th>Project</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leads.length ? (
                          leads.map((lead) => (
                            <tr key={lead.id}>
                              <td>{lead.name}</td>
                              <td>{lead.service}</td>
                              <td>{lead.email}</td>
                              <td>
                                <span className="status-chip status-ok">{lead.status || "new"}</span>
                              </td>
                              <td>{formatDate(lead.receivedAt)}</td>
                              <td>{lead.project}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td className="admin-empty" colSpan="6" style={{ textAlign: "center", padding: "30px", color: "var(--white-dim)" }}>
                              No leads available yet.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            ) : (
              <ContentEditor />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
