import { useRef, useState } from "react";
import { Code, ChevronRight } from "lucide-react";
import { LANG_COLORS, formatCount } from "../utils/helpers";

export default function HeroBanner({ user, topRepo, topLang }) {
  const heroRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
      {/* Mouse-tracking glow */}
      <div
        className="hero-glow"
        style={{ background: `radial-gradient(ellipse at ${glowPos.x}% ${glowPos.y}%, rgba(34,197,94,0.12) 0%, transparent 60%)` }}
      />
      {/* Scan line */}
      <div className="hero-scan" />
      {/* Grid pattern */}
      <div className="hero-grid" />

      <div className="hero-inner">
        {/* Left: text */}
        <div className="hero-text">
          <div className="hero-label">◆ DEVELOPER PROFILE</div>
          <h1 className="hero-name">{user?.name || user?.login || "DEVELOPER"}</h1>
          <p className="hero-bio">{user?.bio || "Open source contributor & system architect"}</p>

          {topRepo && (
            <div className="hero-featured-repo">
              <div
                className="hero-repo-icon"
                style={{
                  background: `${LANG_COLORS[topRepo.language] || "#22c55e"}33`,
                  border: `1px solid ${LANG_COLORS[topRepo.language] || "#22c55e"}44`,
                }}
              >
                <Code size={14} color={LANG_COLORS[topRepo.language] || "#22c55e"} />
              </div>
              <div>
                <div className="hero-repo-name">{topRepo.name}</div>
                <div className="hero-repo-stars">★ {formatCount(topRepo.stargazers_count)} · Top Repo</div>
              </div>
              <ChevronRight size={14} color="#22c55e" />
            </div>
          )}
        </div>

        {/* Center: floating avatar */}
        <div className="hero-avatar-wrap">
          <div className="hero-avatar-glow" />
          <img src={user?.avatar_url} alt={user?.login} className="hero-avatar glow-avatar" />
          <div className="hero-avatar-badge">@{user?.login}</div>
        </div>

        {/* Right: quick stats */}
        <div className="hero-stats">
          {[
            { label: "REPOS",     val: user?.public_repos || 0,           color: "#22c55e" },
            { label: "FOLLOWERS", val: formatCount(user?.followers),       color: "#f59e0b" },
            { label: "FOLLOWING", val: user?.following || 0,               color: "#3b82f6" },
            { label: "TOP LANG",  val: topLang,                            color: LANG_COLORS[topLang] || "#a78bfa" },
          ].map(({ label, val, color }) => (
            <div key={label} className="hero-stat-card">
              <div className="hero-stat-label">{label}</div>
              <div className="hero-stat-val" style={{ color }}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
