import { Search } from "lucide-react";
import { formatCount } from "../utils/helpers";

export default function TopBar({ user, query, setQuery, onSearch, loading, totalStars, totalForks }) {
  return (
    <div className="topbar">
      {/* Live indicator */}
      <div className="live-indicator">
        <div className="pulse-dot" />
        <span className="live-label">LIVE</span>
      </div>

      {/* Search */}
      <div className="search-wrapper">
        <div className="search-input-wrap">
          <Search size={14} className="search-icon" />
          <input
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder="Search GitHub username..."
          />
        </div>
        <button className="search-btn" onClick={onSearch}>
          {loading ? "..." : "FIND"}
        </button>
      </div>

      <div className="topbar-spacer" />

      {/* Stat pills */}
      {[
        { label: "STARS", val: formatCount(totalStars), color: "#f59e0b" },
        { label: "FORKS", val: formatCount(totalForks), color: "#3b82f6" },
      ].map(({ label, val, color }) => (
        <div key={label} className="stat-pill">
          <div className="stat-dot" style={{ background: color }} />
          <span className="stat-pill-label">{label}</span>
          <span className="stat-pill-val" style={{ color }}>{val}</span>
        </div>
      ))}

      {/* User avatar */}
      <div className="topbar-user">
        <div className="topbar-user-info">
          <div className="topbar-user-name">{user?.name || user?.login}</div>
          <div className="topbar-user-followers">
            ⭐ {formatCount(user?.followers)} followers
          </div>
        </div>
        <img src={user?.avatar_url} alt="avatar" className="topbar-avatar" />
      </div>
    </div>
  );
}
