import Link from "next/link";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar glass">
      <div className="container nav-content">
        <Link href="/" className="logo">
          Fin_<span className="text-gradient">Tutor</span>
        </Link>
        <nav className="nav-links">
          <Link href="/courses">Courses</Link>
          <Link href="/dashboard">Dashboard</Link>
          <div className="nav-actions">
            <Link href="/login" className="btn btn-secondary">Sign In</Link>
            <Link href="/register" className="btn btn-primary">Start Learning</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
