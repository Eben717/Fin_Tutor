import Link from "next/link";
import "./page.css";

const features = [
  { title: "Elite Tutors", desc: "Learn from industry-leading finance professionals.", icon: "👨‍💼" },
  { title: "Live Video Coaching", desc: "Interactive, high-definition built-in video rooms.", icon: "🎥" },
  { title: "Advanced Curriculum", desc: "Tailored courses from CFA prep to Quant Modeling.", icon: "📈" }
];

export default function Home() {
  return (
    <main className="page-wrapper">
      <section className="hero">
        <div className="container hero-content animate-fade-in">
          <div className="badge glass">The Future of Finance Education</div>
          <h1 className="hero-title">
            Master Finance with <br />
            <span className="text-gradient">World-Class Professionals</span>
          </h1>
          <p className="hero-subtitle">
            Fin_Tutor is the premier online tuition platform for ambitious finance professionals. Experience unparalleled education with our seamless, in-built video conferencing.
          </p>
          <div className="hero-actions">
            <Link href="/dashboard" className="btn btn-primary lg-btn">View Courses</Link>
            <Link href="/room/demo" className="btn btn-secondary lg-btn glass">Try Demo Room</Link>
          </div>
        </div>
        
        {/* Abstract Finance Graphic Background Elements */}
        <div className="glow-circle shape-1"></div>
        <div className="glow-circle shape-2"></div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, i) => (
              <div key={i} className="card feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
