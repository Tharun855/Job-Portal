export default function Help() {
  return (
    <div className="page">
      <h2 className="page-title">Help & Support</h2>

      <div className="help-grid">
        {/* CARD 1 */}
        <div className="help-card">
          <h3>How to Apply for Jobs</h3>
          <p>
            Go to the Jobs page, select a job you are interested in,
            view job details, click <b>Apply Now</b>, fill the form,
            and submit your application.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="help-card">
          <h3>Required Documents</h3>
          <ul>
            <li>Updated Resume (PDF format)</li>
            <li>Correct academic details (CGPA, Branch)</li>
            <li>Domain & skill information</li>
          </ul>
        </div>

        {/* CARD 3 */}
        <div className="help-card">
          <h3>Interview Preparation</h3>
          <p>
            Visit the Interview page to access preparation PDFs
            and documents related to technical, HR, and aptitude topics.
          </p>
        </div>

        {/* CARD 4 */}
        <div className="help-card">
          <h3>Facing Issues?</h3>
          <p>
            Make sure all required fields are filled correctly
            and your resume is uploaded in PDF format.
          </p>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="help-contact">
        <h3>Contact Support</h3>
        <p>Email: <b>support@fresherjobs.com</b></p>
        <p>Phone: <b>+91 98765 43210</b></p>
      </div>
    </div>
  );
}
