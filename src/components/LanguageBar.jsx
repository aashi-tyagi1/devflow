import { LANG_COLORS, buildLangMap } from "../utils/helpers";

export default function LanguageBar({ repos }) {
  const langMap = buildLangMap(repos);
  const total = repos.length;

  if (Object.keys(langMap).length === 0) return null;

  const sorted = Object.entries(langMap).sort((a, b) => b[1] - a[1]);

  return (
    <div className="lang-bar-card">
      <div className="section-label">LANGUAGE DISTRIBUTION</div>

      {/* Stacked bar */}
      <div className="lang-stacked-bar">
        {sorted.map(([lang, count]) => (
          <div
            key={lang}
            className="lang-segment"
            style={{
              width: `${(count / total) * 100}%`,
              background: LANG_COLORS[lang] || "#22c55e",
            }}
            title={`${lang}: ${Math.round((count / total) * 100)}%`}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="lang-legend">
        {sorted.map(([lang, count]) => (
          <div key={lang} className="lang-legend-item">
            <div className="lang-legend-dot" style={{ background: LANG_COLORS[lang] || "#22c55e" }} />
            <span className="lang-legend-name">{lang}</span>
            <span className="lang-legend-pct">{Math.round((count / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
