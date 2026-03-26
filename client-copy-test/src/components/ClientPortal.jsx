import { useEffect, useState } from "react";
import { fetchJson } from "../lib/api";

function ClientPortal() {
  const [authState, setAuthState] = useState({
    checked: false,
    authenticated: false
  });
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [client, setClient] = useState(null);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authState.authenticated) {
      loadPortal();
    }
  }, [authState.authenticated]);

  async function checkSession() {
    try {
      const payload = await fetchJson("/auth/session");

      if (payload.authenticated && payload.role === "client") {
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

  async function loadPortal() {
    setLoading(true);
    setError("");

    try {
      const [mePayload, projectsPayload] = await Promise.all([
        fetchJson("/portal/me"),
        fetchJson("/portal/projects")
      ]);

      setClient(mePayload.user);
      setProjects(projectsPayload.items || []);
    } catch (requestError) {
      if (/Authentication|required|Access denied/i.test(requestError.message || "")) {
        setAuthState({
          checked: true,
          authenticated: false
        });
      }

      setError(requestError.message || "Unable to load client portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignIn(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = await fetchJson("/auth/client/login", {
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

    setClient(null);
    setProjects([]);
    setAuthState({
      checked: true,
      authenticated: false
    });
  }

  const totalDeliverables = projects.reduce(
    (count, project) => count + project.deliverables.length,
    0
  );

  return (
    <div className="admin-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="admin-topbar">
        <div>
          <p className="eyebrow">MAC client portal</p>
          <h1 className="admin-title">Project visibility for clients</h1>
        </div>
        <div className="admin-topbar-actions">
          <a className="secondary-button" href="/">
            Back to Site
          </a>
          {authState.authenticated ? (
            <button className="ghost-button" onClick={handleSignOut} type="button">
              Sign Out
            </button>
          ) : null}
        </div>
      </header>

      {!authState.checked ? (
        <section className="admin-card admin-login">
          <p className="form-status loading">Checking portal session...</p>
        </section>
      ) : !authState.authenticated ? (
        <section className="admin-card admin-login">
          <div>
            <p className="eyebrow">Client access</p>
            <h2>Login to view your projects.</h2>
            <p className="admin-copy">
              Demo accounts are seeded locally. This portal is built for
              clients to track deliverables, progress, and recent updates.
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
                placeholder="Client username"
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
                placeholder="Client password"
                type="password"
                value={credentials.password}
              />
            </label>

            <button className="primary-button" type="submit">
              {loading ? "Signing in..." : "Enter Portal"}
            </button>

            <div className="portal-demo">
              <span>Demo login 1: `alnoor` / `Portal@123`</span>
              <span>Demo login 2: `nova` / `Portal@123`</span>
            </div>

            {error ? <p className="form-status error">{error}</p> : null}
          </form>
        </section>
      ) : (
        <main className="admin-layout">
          <section className="admin-grid">
            <article className="admin-card mini-stat">
              <span>Company</span>
              <strong>{client?.companyName || authState.user?.companyName || "Client"}</strong>
            </article>
            <article className="admin-card mini-stat">
              <span>Projects</span>
              <strong>{projects.length}</strong>
            </article>
            <article className="admin-card mini-stat">
              <span>Deliverables</span>
              <strong>{totalDeliverables}</strong>
            </article>
            <article className="admin-card mini-stat">
              <span>Contact</span>
              <strong>{client?.contactName || authState.user?.contactName || "Assigned"}</strong>
            </article>
          </section>

          <section className="admin-card">
            <div className="admin-toolbar">
              <div>
                <p className="eyebrow">Portal overview</p>
                <h2>Current project stack</h2>
              </div>
              <button className="secondary-button" onClick={loadPortal} type="button">
                Refresh
              </button>
            </div>

            {error ? <p className="form-status error">{error}</p> : null}
            {loading ? <p className="form-status loading">Loading portal...</p> : null}

            <div className="portal-grid">
              {projects.map((project) => (
                <article className="portal-card" key={project.id}>
                  <div className="portal-card-head">
                    <div>
                      <span>{project.status}</span>
                      <h3>{project.name}</h3>
                    </div>
                    <strong>{project.progress}%</strong>
                  </div>

                  <div className="progress-track">
                    <span style={{ width: `${project.progress}%` }} />
                  </div>

                  <p className="portal-meta">Due: {project.dueDate}</p>

                  <div className="portal-block">
                    <p className="eyebrow">Deliverables</p>
                    <ul className="portal-list">
                      {project.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="portal-block">
                    <p className="eyebrow">Latest updates</p>
                    <ul className="portal-list">
                      {project.updates.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default ClientPortal;
