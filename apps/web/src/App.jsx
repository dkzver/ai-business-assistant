import { useEffect, useState } from "react";

export default function App() {
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
    fetch(`${apiUrl}/health`)
      .then(response => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then(data => setApiStatus(data.status === "ok" ? "online" : "unavailable"))
      .catch(() => setApiStatus("offline"));
  }, []);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="AI Business Assistant home">
          <span className="brand-mark">A</span>
          <span>AI Business Assistant</span>
        </a>
        <span className={`status status--${apiStatus}`}>
          <span className="status-dot" />
          API {apiStatus}
        </span>
      </header>

      <section className="hero">
        <p className="eyebrow">SMALL BUSINESS WORKSPACE</p>
        <h1>Run your business.<br /><span>Keep every detail in control.</span></h1>
        <p className="intro">
          Your workspace for customer relationships, service pricing, proposals
          and AI-assisted communication.
        </p>
        <div className="launch-card">
          <div>
            <p className="card-label">PROJECT FOUNDATION</p>
            <h2>Workspace is being prepared</h2>
            <p>The application shell and API are connected. Core business modules will be added in the next milestones.</p>
          </div>
          <div className="module-list">
            <span>CRM</span><span>AI Assistant</span><span>Pricing</span><span>Proposals</span>
          </div>
        </div>
      </section>
      <footer>AI Business Assistant <span>·</span> Foundation 0.1.0</footer>
    </main>
  );
}
