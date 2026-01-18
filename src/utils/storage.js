export const loadJobs = () => {
  const data = localStorage.getItem("jobs");
  return data ? JSON.parse(data) : [];
};

export const saveJobs = (jobs) => {
  localStorage.setItem("jobs", JSON.stringify(jobs));
};
