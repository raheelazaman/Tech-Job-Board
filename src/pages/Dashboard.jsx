import { Link } from "react-router-dom";
import { jobs } from "../mockData";

const SAVED = [jobs[0], jobs[2], jobs[5]];
const APPLIED = [
  { ...jobs[1], status: "Interview", date: "Jun 18" },
  { ...jobs[3], status: "Applied", date: "Jun 20" },
  { ...jobs[7], status: "Rejected", date: "Jun 10" },
];

const statusColor = {
  Applied: "#6366f1",
  Interview: "#10b981",
  Rejected: "#ef4444",
  Offer: "#f59e0b",
};

export default function Dashboard({ user }) {
  if (!user) {
    return (
      <main className="auth-page">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
          <h2>Sign in to view your dashboard</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Track applications, save roles, and manage your job search.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
            <Link to="/login" className="btn btn-primary">Log in</Link>
            <Link to="/register" className="btn btn-ghost">Sign up</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-inner">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-greeting">Hello, {user.name} 👋</h1>
            <p className="dashboard-sub">Here's where your job search stands.</p>
          </div>
          <Link to="/" className="btn btn-primary">Browse jobs</Link>
        </div>

        <div className="dashboard-stats">
          <div className="dash-stat">
            <div className="dash-stat-num">3</div>
            <div className="dash-stat-label">Applications</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num">1</div>
            <div className="dash-stat-label">Interviews</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num">3</div>
            <div className="dash-stat-label">Saved roles</div>
          </div>
          <div className="dash-stat">
            <div className="dash-stat-num">0</div>
            <div className="dash-stat-label">Offers</div>
          </div>
        </div>

        <section className="dash-section">
          <h2>Applications</h2>
          <div className="applications-list">
            {APPLIED.map((job) => (
              <Link to={`/job/${job.id}`} key={job.id} className="application-row">
                <div className="app-logo" style={{ background: job.color }}>{job.logo}</div>
                <div className="app-info">
                  <div className="app-title">{job.title}</div>
                  <div className="app-company">{job.company} · {job.location}</div>
                </div>
                <div className="app-right">
                  <span
                    className="status-badge"
                    style={{
                      background: statusColor[job.status] + "20",
                      color: statusColor[job.status],
                    }}
                  >
                    {job.status}
                  </span>
                  <span className="app-date">{job.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="dash-section">
          <h2>Saved roles</h2>
          <div className="saved-grid">
            {SAVED.map((job) => (
              <Link to={`/job/${job.id}`} key={job.id} className="saved-card">
                <div className="saved-logo" style={{ background: job.color }}>{job.logo}</div>
                <div>
                  <div className="saved-title">{job.title}</div>
                  <div className="saved-company">{job.company}</div>
                  <div className="saved-salary">{job.salary}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
