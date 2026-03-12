import Link from "next/link";
import "./dashboard.css";

const upcomingSessions = [
  { id: 1, title: "Advanced Corporate Finance", time: "Today, 14:00 GMT", tutor: "Dr. Sarah Jenkins", roomId: "corp-fin-101" },
  { id: 2, title: "Quantitative Risk Modeling", time: "Tomorrow, 09:30 GMT", tutor: "Prof. Michael Chen", roomId: "quant-risk-202" }
];

const availableCourses = [
  { id: "cfa-prep", title: "CFA Level II Preparatory", level: "Advanced", topics: "Equity, Fixed Income, Derivatives" },
  { id: "fin-modeling", title: "Financial Modeling Mastery", level: "Intermediate", topics: "DCF, LBO, M&A Models" },
  { id: "crypto-econ", title: "Crypto-Economics & Web3 Finance", level: "Advanced", topics: "DeFi Protocols, Tokenomics" }
];

export default function Dashboard() {
  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar glass">
        <div className="sidebar-header">
          <h2>Student Portal</h2>
        </div>
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="active">Overview</Link>
          <Link href="/dashboard/courses">My Courses</Link>
          <Link href="/dashboard/schedule">Schedule</Link>
          <Link href="/dashboard/grades">Grades & Transcripts</Link>
        </nav>
        <div className="sidebar-footer">
          <button className="btn btn-secondary w-full">Sign Out</button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="dashboard-main">
        <header className="dashboard-header align-between">
          <div>
            <h1>Welcome back, <span className="text-gradient">Alex</span></h1>
            <p className="text-muted">Here's your learning overview for today.</p>
          </div>
          <div className="user-profile">
            <div className="avatar">A</div>
          </div>
        </header>

        <div className="dashboard-grid">
          {/* Upcoming Live Sessions */}
          <section className="dashboard-section col-span-2">
            <div className="section-header align-between">
              <h2>Upcoming Live Sessions</h2>
              <Link href="/dashboard/schedule" className="link-text">View all</Link>
            </div>
            <div className="session-list">
              {upcomingSessions.map(session => (
                <div key={session.id} className="card session-card align-between">
                  <div className="session-info">
                    <h3>{session.title}</h3>
                    <p className="text-muted">{session.tutor} • {session.time}</p>
                  </div>
                  <Link href={`/room/${session.roomId}`} className="btn btn-primary">Join Room</Link>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Stats */}
          <section className="dashboard-section card stats-card glass">
             <h2>Learning Progress</h2>
             <div className="stat-group mt-4">
               <div className="stat-value text-gradient">84%</div>
               <div className="stat-label">Course Completion</div>
             </div>
             <div className="stat-group mt-4">
               <div className="stat-value">12</div>
               <div className="stat-label">Hours this week</div>
             </div>
          </section>

          {/* Recommended Courses */}
          <section className="dashboard-section col-span-3">
             <h2>Available Courses</h2>
             <div className="course-grid mt-4">
               {availableCourses.map(course => (
                 <div key={course.id} className="card course-card">
                   <div className="course-badge">{course.level}</div>
                   <h3>{course.title}</h3>
                   <p className="text-muted mt-2">{course.topics}</p>
                   <button className="btn btn-secondary mt-4 w-full">Enroll Now</button>
                 </div>
               ))}
             </div>
          </section>
        </div>
      </main>
    </div>
  );
}
