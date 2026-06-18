import { Code, ExternalLink, Star } from "lucide-react";
import { GitFork } from "lucide-react";
import { LANG_COLORS, formatCount, formatDate } from "../utils/helpers";

export default function RepoCard({ repo }) {
  const langColor = LANG_COLORS[repo.language] || "#22c55e";

  return (
    <div className="repo-card">
      {/* Top color accent line */}
      <div className="repo-card-accent" style={{ background: `linear-gradient(90deg, ${langColor}88, transparent)` }} />
      {/* Corner glow */}
      <div className="repo-card-corner-glow" style={{ background: `radial-gradient(ellipse at top right, ${langColor}18 0%, transparent 60%)` }} />

      {/* Header */}
      <div className="repo-card-header">
        <div className="repo-card-title-row">
          <div
            className="repo-lang-icon"
            style={{ background: `${langColor}22`, border: `1px solid ${langColor}44` }}
          >
            <Code size={12} color={langColor} />
          </div>
          <span className="repo-name">{repo.name}</span>
        </div>
        <ExternalLink size={12} color="#4b6b52" />
      </div>

      {/* Description */}
      <p className="repo-description">
        {repo.description || "No description provided"}
      </p>

      {/* Footer */}
      <div className="repo-card-footer">
        {repo.language && (
          <div className="repo-lang-tag">
            <div className="repo-lang-dot" style={{ background: langColor }} />
            <span>{repo.language}</span>
          </div>
        )}
        <div className="repo-stat">
          <Star size={11} color="#f59e0b" fill="#f59e0b" />
          <span>{formatCount(repo.stargazers_count)}</span>
        </div>
        <div className="repo-stat">
          <GitFork size={11} color="#6b7280" />
          <span>{formatCount(repo.forks_count)}</span>
        </div>
        <div className="repo-date">{formatDate(repo.updated_at)}</div>
      </div>
    </div>
  );
}
