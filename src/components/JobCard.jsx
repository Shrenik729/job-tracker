export default function JobCard({ job }) {
  return (
    <div className="job-card-small">
      <div>
        <strong>{job.company}</strong>
        <div className="job-role">{job.role}</div>
      </div>

      <div className="job-meta">
        <span className="ai-style-change-1">{job.status}</span>
        <span>{job.date}</span>
      </div>
    </div>
  );
}
