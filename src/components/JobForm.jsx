import { useState } from "react";

export default function JobForm({ onAdd }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const submit = () => {
    if (!company || !role) return;
    onAdd({
      id: Date.now(),
      company,
      role,
      status,
      date: new Date().toLocaleDateString(),
    });
    setCompany("");
    setRole("");
  };

  return (
    <div className="form">
      <input
        placeholder="Company name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        placeholder="Job role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>
      <button onClick={submit}>Add Job</button>
    </div>
  );
}
