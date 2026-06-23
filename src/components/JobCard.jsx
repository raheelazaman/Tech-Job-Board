import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <Link to={`/job/${job.id}`} className="job-card">
      <div className="job-card-header">
        <div className="company-logo" style={{ background: job.color }}>
          {job.logo}
        </div>
        <div className="job-meta">
          <span className="job-company">{job.company}</span>
          <div className="job-badges">
            {job.remote && <span className="badge badge-remote">Remote</span>}
            <span className="badge badge-type">{job.type}</span>
          </div>
        </div>
        <span className="job-posted">{job.posted}</span>
      </div>

      <h3 className="job-title">{job.title}</h3>

      <div className="job-details">
        <span className="job-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          {job.location}
        </span>
        <span className="job-salary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
          {job.salary}
        </span>
      </div>

      <div className="job-tags">
        {job.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </Link>
  );
}
