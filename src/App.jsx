import { useEffect, useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import { loadJobs, saveJobs } from "./utils/storage";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => setJobs(loadJobs()), []);
  useEffect(() => saveJobs(jobs), [jobs]);

  const filteredJobs =
    filter === "All" ? jobs : jobs.filter((j) => j.status === filter);

  return (
    <div className="container">
      <div className="header">
        <h1>Job Application Tracker</h1>
        <span>Total: {jobs.length}</span>
      </div>

      <div className="card">
        <JobForm onAdd={(job) => setJobs([...jobs, job])} />
      </div>

      <div className="filters">
        {["All", "Applied", "Interview", "Offer", "Rejected"].map((s) => (
          <button
            key={s}
            className={`filter-btn ${filter === s ? "active" : ""}`}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <JobList jobs={filteredJobs} />
    </div>
  );
}
