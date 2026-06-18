import { BarChart3, Star, GitFork, Calendar, Code, TrendingUp } from "lucide-react";
import { formatCount, buildLangMap, LANG_COLORS, getTopLanguage } from "../utils/helpers";
import LanguageBar from "./LanguageBar";

export default function StatsView({ user, repos }) {
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);
  const totalWatchers = repos.reduce((s, r) => s + (r.watchers_count || 0), 0);
  const topLang = getTopLanguage(repos);
  const langMap = buildLangMap(repos);
  const langCount = Object.keys(langMap).length;

  // Account age
  const createdDate = new Date(user?.created_at);
  const now = new Date();
  const years = Math.floor((now - createdDate) / (365.25 * 24 * 60 * 60 * 1000));

  // Average stars per repo
  const avgStars = repos.length > 0 ? Math.round(totalStars / repos.length) : 0;

  // Most recently updated repo
  const recentRepo = [...repos].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))[0];

  const statCards = [
    { icon: Code, label: "REPOSITORIES", value: user?.public_repos || repos.length, color: "#22c55e" },
    { icon: Star, label: "TOTAL STARS", value: formatCount(totalStars), color: "#f59e0b" },
    { icon: GitFork, label: "TOTAL FORKS", value: formatCount(totalForks), color: "#3b82f6" },
    { icon: TrendingUp, label: "WATCHERS", value: formatCount(totalWatchers), color: "#a78bfa" },
    { icon: BarChart3, label: "LANGUAGES", value: langCount, color: "#ec4899" },
    { icon: Calendar, label: "ACCOUNT AGE", value: `${years}y`, color: "#06b6d4" },
  ];

  return (
    <div className="stats-view">
      <div className="section-label">PROFILE STATISTICS</div>

      {/* Stat cards grid */}
      <div className="stats-cards-grid">
        {statCards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="stats-card">
            <div className="stats-card-icon" style={{ background: `${color}18`, border: `1px solid ${color}33` }}>
              <Icon size={18} color={color} />
            </div>
            <div className="stats-card-info">
              <div className="stats-card-label">{label}</div>
              <div className="stats-card-value" style={{ color }}>{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights */}
      <div className="stats-insights">
        <div className="section-label" style={{ marginTop: "20px" }}>INSIGHTS</div>
        <div className="insight-cards">
          <div className="insight-card">
            <div className="insight-label">Top Language</div>
            <div className="insight-value" style={{ color: LANG_COLORS[topLang] || "#22c55e" }}>{topLang}</div>
          </div>
          <div className="insight-card">
            <div className="insight-label">Avg Stars / Repo</div>
            <div className="insight-value" style={{ color: "#f59e0b" }}>{formatCount(avgStars)}</div>
          </div>
          <div className="insight-card">
            <div className="insight-label">Followers</div>
            <div className="insight-value" style={{ color: "#22c55e" }}>{formatCount(user?.followers)}</div>
          </div>
          {recentRepo && (
            <div className="insight-card">
              <div className="insight-label">Most Recently Updated</div>
              <div className="insight-value" style={{ color: "#3b82f6" }}>{recentRepo.name}</div>
            </div>
          )}
        </div>
      </div>

      {/* Language distribution */}
      <div style={{ marginTop: "20px" }}>
        <LanguageBar repos={repos} />
      </div>
    </div>
  );
}
