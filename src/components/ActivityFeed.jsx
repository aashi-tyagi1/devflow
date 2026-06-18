import { Activity, GitCommit, GitPullRequest, AlertCircle, ExternalLink, Star, GitFork, Plus, Trash2, MessageSquare, Tag, Eye } from "lucide-react";
import { parseGitHubEvents, buildHeatmapData, DEMO_ACTIVITY } from "../utils/helpers";

// Maps activity type → icon + color
const TYPE_CONFIG = {
  commit:  { icon: GitCommit,       color: "#22c55e" },
  pr:      { icon: GitPullRequest,  color: "#3b82f6" },
  issue:   { icon: AlertCircle,     color: "#f59e0b" },
  create:  { icon: Plus,            color: "#a78bfa" },
  delete:  { icon: Trash2,          color: "#ef4444" },
  star:    { icon: Star,            color: "#f59e0b" },
  fork:    { icon: GitFork,         color: "#6b7280" },
  comment: { icon: MessageSquare,   color: "#06b6d4" },
  release: { icon: Tag,             color: "#ec4899" },
  other:   { icon: Eye,             color: "#6b7280" },
};

function ActivityFeed({ user, events }) {
  // Parse real events if available, otherwise fall back to demo data
  const rawEvents = events && events.length > 0 ? events : null;
  const activityItems = rawEvents ? parseGitHubEvents(rawEvents) : DEMO_ACTIVITY;
  const heatmapCells = buildHeatmapData(rawEvents || []);

  // Get month labels for heatmap
  const firstDate = heatmapCells.length > 0 ? new Date(heatmapCells[0].date) : new Date();
  const lastDate = heatmapCells.length > 0 ? new Date(heatmapCells[heatmapCells.length - 1].date) : new Date();
  const startMonth = firstDate.toLocaleString("en-US", { month: "short" });
  const endLabel = "Today";

  return (
    <div className="activity-panel">
      {/* Header */}
      <div className="activity-header">
        <Activity size={14} color="#22c55e" />
        <span className="activity-title">ACTIVITY</span>
        <div className="activity-header-spacer" />
        {rawEvents && (
          <>
            <span className="live-label">LIVE</span>
            <div className="pulse-dot" />
          </>
        )}
        {!rawEvents && (
          <span className="activity-demo-badge">DEMO</span>
        )}
      </div>

      {/* Activity list */}
      <div className="activity-list">
        {activityItems.slice(0, 15).map((item, i) => {
          const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.other;
          const { icon: Icon, color } = config;
          return (
            <div key={i} className="activity-item">
              <div className="activity-icon-wrap" style={{ background: `${color}22`, border: `1px solid ${color}44` }}>
                <Icon size={12} color={color} />
              </div>
              <div className="activity-content">
                <div className="activity-repo">{item.repo}</div>
                <div className="activity-msg">{item.msg}</div>
                <div className="activity-time">{item.time}</div>
              </div>
            </div>
          );
        })}
        {activityItems.length === 0 && (
          <div className="activity-empty">No recent activity found</div>
        )}
      </div>

      {/* Mini contribution heatmap */}
      <div className="heatmap-section">
        <div className="section-label">CONTRIBUTIONS</div>
        <div className="heatmap-grid">
          {heatmapCells.map((cell, i) => (
            <div
              key={i}
              className="heatmap-cell"
              style={{ background: `rgba(34,197,94,${cell.alpha})` }}
              title={`${cell.date}: ${cell.count} event${cell.count !== 1 ? "s" : ""}`}
            />
          ))}
        </div>
        <div className="heatmap-labels">
          <span>{startMonth}</span>
          <span>{endLabel}</span>
        </div>
      </div>

      {/* GitHub link */}
      <div className="activity-footer">
        <a href={user?.html_url} target="_blank" rel="noreferrer" className="github-link">
          <ExternalLink size={13} />
          VIEW ON GITHUB
        </a>
      </div>
    </div>
  );
}

export default ActivityFeed;