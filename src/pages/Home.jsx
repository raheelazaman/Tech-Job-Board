import { useState, useMemo } from "react";
import JobCard from "../components/JobCard";
import { jobs } from "../mockData";

const ALL_TYPES = ["All", "Full-time", "Part-time", "Contract"];
const ALL_REMOTE = ["All", "Remote", "On-site"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [remoteFilter, setRemoteFilter] = useState("All");

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q)) ||
        job.location.toLowerCase().includes(q);

      const matchesType = typeFilter === "All" || job.type === typeFilter;
      const matchesRemote =
        remoteFilter === "All" ||
        (remoteFilter === "Remote" && job.remote) ||
        (remoteFilter === "On-site" && !job.remote);

      return matchesQuery && matchesType && matchesRemote;
    });
  }, [query, typeFilter, remoteFilter]);

  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">2,400+ tech roles, updated daily</div>
          <h1 className="hero-headline">
            Find your next<br />
            <span className="headline-accent">engineering role</span>
          </h1>
          <p className="hero-sub">
            Curated jobs from startups and top tech companies — filtered for quality,
            not volume.
          </p>

          <div className="search-bar">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search by title, company, or skill…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery("")}>
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat"><span className="stat-num">11</span><span className="stat-label">Open roles</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">8</span><span className="stat-label">Companies</span></div>
          <div className="stat-divider" />
          <div className="stat"><span className="stat-num">5</span><span className="stat-label">Remote</span></div>
        </div>
      </section>

      <section className="jobs-section">
        <div className="jobs-sidebar">
          <div className="filter-group">
            <label className="filter-label">Job Type</label>
            {ALL_TYPES.map((t) => (
              <button
                key={t}
                className={`filter-btn ${typeFilter === t ? "active" : ""}`}
                onClick={() => setTypeFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <label className="filter-label">Location</label>
            {ALL_REMOTE.map((r) => (
              <button
                key={r}
                className={`filter-btn ${remoteFilter === r ? "active" : ""}`}
                onClick={() => setRemoteFilter(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="jobs-main">
          <div className="jobs-count">
            {filtered.length === jobs.length
              ? `All ${jobs.length} roles`
              : `${filtered.length} of ${jobs.length} roles`}
            {query && <span className="query-label"> matching "{query}"</span>}
          </div>

          {filtered.length > 0 ? (
            <div className="jobs-list">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No roles found</h3>
              <p>Try adjusting your search or clearing the filters.</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setQuery("");
                  setTypeFilter("All");
                  setRemoteFilter("All");
                }}
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
