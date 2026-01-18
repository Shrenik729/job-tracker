import JobCard from "./JobCard";

export default function JobList({ jobs }) {
  if (!jobs.length)
    return <p style={{ opacity: 0.6 }}>No job applications yet</p>;

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
