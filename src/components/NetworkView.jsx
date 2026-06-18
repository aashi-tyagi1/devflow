import { Users, UserPlus, ExternalLink, MapPin, Calendar } from "lucide-react";
import { formatCount, formatDate } from "../utils/helpers";

export default function NetworkView({ user }) {
  const joinDate = user?.created_at ? formatDate(user.created_at) : "N/A";
  const joinYear = user?.created_at ? new Date(user.created_at).getFullYear() : "";

  return (
    <div className="network-view">
      <div className="section-label">NETWORK & PROFILE</div>

      {/* Profile card */}
      <div className="network-profile-card">
        <div className="network-profile-top">
          <img src={user?.avatar_url} alt={user?.login} className="network-avatar" />
          <div className="network-profile-info">
            <div className="network-name">{user?.name || user?.login}</div>
            <div className="network-login">@{user?.login}</div>
            {user?.bio && <div className="network-bio">{user.bio}</div>}
          </div>
        </div>

        <div className="network-meta">
          {user?.location && (
            <div className="network-meta-item">
              <MapPin size={13} color="#6b7280" />
              <span>{user.location}</span>
            </div>
          )}
          <div className="network-meta-item">
            <Calendar size={13} color="#6b7280" />
            <span>Joined {joinDate} {joinYear}</span>
          </div>
        </div>
      </div>

      {/* Follower/Following cards */}
      <div className="network-stats-row">
        <div className="network-stat-card">
          <div className="network-stat-icon" style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}>
            <Users size={20} color="#22c55e" />
          </div>
          <div className="network-stat-value" style={{ color: "#22c55e" }}>{formatCount(user?.followers)}</div>
          <div className="network-stat-label">FOLLOWERS</div>
        </div>
        <div className="network-stat-card">
          <div className="network-stat-icon" style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)" }}>
            <UserPlus size={20} color="#3b82f6" />
          </div>
          <div className="network-stat-value" style={{ color: "#3b82f6" }}>{formatCount(user?.following)}</div>
          <div className="network-stat-label">FOLLOWING</div>
        </div>
      </div>

      {/* GitHub link */}
      <a href={user?.html_url} target="_blank" rel="noreferrer" className="network-github-link">
        <ExternalLink size={14} />
        VIEW FULL PROFILE ON GITHUB
      </a>
    </div>
  );
}
