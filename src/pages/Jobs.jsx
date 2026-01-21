import { jobs } from "../data/jobs";
import { useNavigate } from "react-router-dom";

export default function Jobs() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h2 className="page-title">Available Jobs</h2>

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-box">
            <h3 className="job-company">{job.company}</h3>
            <p className="job-role">{job.role}</p>

            <button
              className="apply-btn"
              onClick={() => navigate(`/apply/${job.id}`)}
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
