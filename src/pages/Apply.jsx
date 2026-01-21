import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { useState } from "react";

export default function Apply() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === Number(id));

  const [showForm, setShowForm] = useState(false);

  if (!job) return <p>Job not found</p>;

  const submitForm = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${job.company}`);
  };

  return (
    <div className="page">
      {/* JOB DETAILS */}
      <div className="job-details-box">
        <h2>{job.company}</h2>
        <h3>{job.role}</h3>

        <h4>Description</h4>
        <p>{job.description}</p>

        <h4>Requirements</h4>
        <ul>
          {job.requirements.map((req, i) => (
            <li key={i}>{req}</li>
          ))}
        </ul>

        {!showForm && (
          <button
            className="apply-btn"
            onClick={() => setShowForm(true)}
          >
            Apply Now
          </button>
        )}
      </div>

      {/* APPLICATION FORM */}
      {showForm && (
        <div className="apply-form-box">
          <h3>Application Form</h3>

          <form onSubmit={submitForm}>
            <input placeholder="Full Name" required />
            <input placeholder="Roll Number" required />
            <input placeholder="Branch" required />
            <input placeholder="CGPA" required />
            <input placeholder="Domain" required />
            <input  placeholder="" type="file" required />

            <button type="submit" className="submit-btn">
              Submit Application
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
