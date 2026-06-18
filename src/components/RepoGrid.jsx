import { useState } from "react";
import { Search } from "lucide-react";
import RepoCard from "./RepoCard";

const TABS = ["All Repos", "Most Stars", "Most Forks", "Recently Updated"];

export default function RepoGrid({ repos }) {
  const [activeTab, setActiveTab] = useState("All Repos");
  const [filter, setFilter] = useState("");

  // Sort based on active tab
  const sorted = [...repos].sort((a, b) => {
    if (activeTab === "Most Stars") return b.stargazers_count - a.stargazers_count;
    if (activeTab === "Most Forks") return b.forks_count - a.forks_count;
    if (activeTab === "Recently Updated") return new Date(b.updated_at) - new Date(a.updated_at);
    return 0; // All Repos: original order
  });

  // Then filter by search text
  const displayed = sorted.filter(
    (r) =>
      r.name.toLowerCase().includes(filter.toLowerCase()) ||
      (r.description || "").toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      {/* Tab bar */}
      <div className="tab-bar">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            <div className={`tab-dot ${activeTab === tab ? "active" : ""}`} />
            {tab}
          </button>
        ))}

        <div className="tab-spacer" />

        {/* Filter input */}
        <div className="filter-wrap">
          <Search size={12} className="filter-icon" />
          <input
            className="filter-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter repos..."
          />
        </div>
      </div>

      {/* Grid */}
      <div className="repo-grid">
        {displayed.length > 0
          ? displayed.map((repo) => <RepoCard key={repo.id} repo={repo} />)
          : <p className="no-results">No repositories match your filter.</p>
        }
      </div>
    </div>
  );
}
