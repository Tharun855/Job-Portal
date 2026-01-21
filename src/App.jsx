import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Apply from "./pages/Apply";
import Interview from "./pages/Interview";
import Help from "./pages/Help";

export default function App() {
  return (
    <BrowserRouter>
    

      <nav className="navbar">
  <div className="nav-logo">
    <img src="images/logo.svg" alt="Job Portal Logo" />
  Fresher<span>Jobs</span>
  </div>

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/jobs">Jobs</Link>
    <Link to="/interview">Interview</Link>
    <Link to="/help" className="nav-btn">
      Help
    </Link>
  </div>
</nav>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/apply/:id" element={<Apply />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </BrowserRouter>
  );
}
