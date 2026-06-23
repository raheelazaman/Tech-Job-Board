import { useParams, Link } from "react-router-dom";
import { jobs } from "../mockData";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="not-found">
        <h2>Job not found</h2>
        <Link to="/" className="btn btn-primary">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <main className="job-details-page">
      <div className="job-details-inner">
        <Link to="/" className="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          All jobs
        </Link>

        <div className="details-layout">
          <div className="details-main">
            <div className="details-header">
              <div className="company-logo-lg" style={{ background: job.color }}>
                {job.logo}
              </div>
              <div>
                <h1 className="details-title">{job.title}</h1>
                <div className="details-meta">
                  <span>{job.company}</span>
                  <span className="meta-dot">·</span>
                  <span>{job.location}</span>
                  <span className="meta-dot">·</span>
                  <span>Posted {job.posted}</span>
                </div>
                <div className="details-badges">
                  {job.remote && <span className="badge badge-remote">Remote</span>}
                  <span className="badge badge-type">{job.type}</span>
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <section className="details-section">
              <h2>About the role</h2>
              <p>{job.description}</p>
            </section>

            <section className="details-section">
              <h2>Responsibilities</h2>
              <ul className="details-list">
                {job.responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>Requirements</h2>
              <ul className="details-list">
                {job.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </section>

            <section className="details-section">
              <h2>About {job.company}</h2>
              <p>{job.about}</p>
            </section>
          </div>

          <aside className="details-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-salary">
                <div className="salary-label">Compensation</div>
                <div className="salary-range">{job.salary}</div>
                <div className="salary-note">Annual, full-time</div>
              </div>

              <button className="btn btn-primary btn-full apply-btn">
                Apply for this role
              </button>
              <button className="btn btn-ghost btn-full">
                Save job
              </button>

              <div className="sidebar-details">
                <div className="sidebar-row">
                  <span className="sidebar-key">Company</span>
                  <span className="sidebar-val">{job.company}</span>
                </div>
                <div className="sidebar-row">
                  <span className="sidebar-key">Location</span>
                  <span className="sidebar-val">{job.location}</span>
                </div>
                <div className="sidebar-row">
                  <span className="sidebar-key">Type</span>
                  <span className="sidebar-val">{job.type}</span>
                </div>
                <div className="sidebar-row">
                  <span className="sidebar-key">Remote</span>
                  <span className="sidebar-val">{job.remote ? "Yes" : "No"}</span>
                </div>
                <div className="sidebar-row">
                  <span className="sidebar-key">Posted</span>
                  <span className="sidebar-val">{job.posted}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
