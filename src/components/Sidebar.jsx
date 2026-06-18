import { Activity, BookOpen, TrendingUp, GitCommit, Users, Award, Terminal, Zap } from "lucide-react";

const NAV_ITEMS = [
  { icon: Activity, label: "Overview", id: "overview" },
  { icon: BookOpen, label: "Repos", id: "repos" },
  { icon: TrendingUp, label: "Stats", id: "stats" },
  { icon: GitCommit, label: "Activity", id: "activity" },
  { icon: Users, label: "Network", id: "network" },
  { icon: Award, label: "Top Repos", id: "top" },
];

export default function Sidebar({ activeNav, setActiveNav }) {
  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <Terminal size={18} color="#fff" />
      </div>

      {/* Nav buttons */}
      {NAV_ITEMS.map(({ icon: Icon, label, id }) => (
        <button
          key={id}
          className={`nav-btn ${activeNav === id ? "active" : ""}`}
          onClick={() => setActiveNav(id)}
          title={label}
        >
          <Icon size={18} />
        </button>
      ))}

      <div className="sidebar-spacer" />

      {/* Bottom icon */}
      <div className="sidebar-bottom-icon">
        <Zap size={14} color="#22c55e" />
      </div>
    </div>
  );
}
