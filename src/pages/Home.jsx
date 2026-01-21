import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
    
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresher Job Portal</h1>
          <p>
            Apply for your first tech job and prepare with interview resources.
          </p>

          <Link to="/jobs" className="hero-btn">
            View Jobs
          </Link>
        </div>
      </section>

      {/* INFO SECTION */}
      <section className="home-info">
        <div className="info-card">
          <h3>Apply for Jobs</h3>
          <p>Browse available fresher jobs and apply easily.</p>
        </div>

        <div className="info-card">
          <h3>Interview Prepation</h3>
          <p>Access interview PDFs and preparation materials.</p>
        </div>

        <div className="info-card">
          <h3>Get Support</h3>
          <p>Need help? Check our help section anytime.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Fresher Job Portal. All rights reserved.</p>
      </footer>
    </>
  );
}
