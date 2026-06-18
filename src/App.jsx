import { useState } from "react";
import "./App.css";

import Sidebar      from "./components/Sidebar";
import TopBar       from "./components/TopBar";
import HeroBanner   from "./components/HeroBanner";
import RepoGrid     from "./components/RepoGrid";
import LanguageBar  from "./components/LanguageBar";
import ActivityFeed from "./components/ActivityFeed";
import LoadingSkeleton from "./components/LoadingSkeleton";
import StatsView    from "./components/StatsView";
import NetworkView  from "./components/NetworkView";

import { fetchDevFlow } from "./services/api";
import { DEMO_USER, DEMO_REPOS, getTopLanguage } from "./utils/helpers";

export default function App() {
  const [query,     setQuery]     = useState("");
  const [user,      setUser]      = useState(DEMO_USER);
  const [repos,     setRepos]     = useState(DEMO_REPOS);
  const [events,    setEvents]    = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState(null);
  const [activeNav, setActiveNav] = useState("overview");
  const [filter, setFilter] = useState("all");

  const handleSearch = async () => {

    console.log("Searching:",query);
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { user: u, repos: r, events: e } = await fetchDevFlow(query.trim());
      console.log("API Success: ",u,r,e);
      setUser(u);
      setRepos(Array.isArray(r) ? r : []);
      setEvents(Array.isArray(e) ? e : []);
      setActiveNav("overview");
    } catch (e) {
      console.log("API Error: ",e.message);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Derived values used by multiple components
  const topRepo    = repos.length > 0 ? [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0] : null;
  const topLang    = getTopLanguage(repos);
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);

  let filteredRepos = [...repos];

  if (filter === "stars") {
    filteredRepos.sort((a, b) => b.stargazers_count - a.stargazers_count);
  }
  if (filter === "forks") {
    filteredRepos.sort((a, b) => b.forks_count - a.forks_count);
  }
  if (filter === "recent") {
    filteredRepos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  }

  // Top repos: top 6 by stars
  const topRepos = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);

  // Render the main content area based on active nav
  const renderContent = () => {
    if (loading) {
      return <LoadingSkeleton />;
    }

    switch (activeNav) {
      case "overview":
        return (
          <>
            <HeroBanner user={user} topRepo={topRepo} topLang={topLang} />

            {error && (
              <div className="error-box">
                <span className="error-icon">⚠</span>
                <div className="error-content">
                  <div className="error-title">Something went wrong</div>
                  <div className="error-message">{error}</div>
                </div>
              </div>
            )}

            <div className="repo-filters">
              {["all", "stars", "forks", "recent"].map((type) => (
                <button
                  key={type}
                  className={filter === type ? "active-filter" : ""}
                  onClick={() => setFilter(type)}
                >
                {type}
                </button>
              ))}
            </div>

            <RepoGrid repos={filteredRepos} />

            <LanguageBar repos={repos} />
          </>
        );

      case "repos":
        return (
          <>
            <div className="section-label" style={{ marginBottom: "4px" }}>ALL REPOSITORIES</div>
            <RepoGrid repos={filteredRepos} />
          </>
        );

      case "stats":
        return <StatsView user={user} repos={repos} />;

      case "activity":
        return (
          <div className="activity-fullwidth">
            <ActivityFeed user={user} events={events} />
          </div>
        );

      case "network":
        return <NetworkView user={user} />;

      case "top":
        return (
          <>
            <div className="section-label" style={{ marginBottom: "4px" }}>TOP REPOSITORIES BY STARS</div>
            <RepoGrid repos={topRepos} />
          </>
        );

      default:
        return null;
    }
  };


  return (
    <div className="app">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <div className="main">
        <TopBar
          user={user}
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          loading={loading}
          totalStars={totalStars}
          totalForks={totalForks}
        />

        <div className="content">
          {/* Scrollable left area */}
          <div className="left-area">
            {renderContent()}
          </div>

          {/* Right panel — Activity Feed (visible on overview) */}
          {activeNav === "overview" && !loading && (
            <ActivityFeed user={user} events={events} />
          )}
        </div>
      </div>
    </div>
  );
}
