export default function LoadingSkeleton() {
  return (
    <div className="loading-skeleton">
      {/* Hero skeleton */}
      <div className="skeleton-hero">
        <div className="skeleton-block skeleton-shimmer" style={{ width: "40%", height: "16px" }} />
        <div className="skeleton-block skeleton-shimmer" style={{ width: "70%", height: "36px", marginTop: "12px" }} />
        <div className="skeleton-block skeleton-shimmer" style={{ width: "55%", height: "14px", marginTop: "10px" }} />
        <div className="skeleton-avatar-wrap">
          <div className="skeleton-avatar skeleton-shimmer" />
        </div>
      </div>

      {/* Repo grid skeleton */}
      <div className="skeleton-grid">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-block skeleton-shimmer" style={{ width: "60%", height: "14px" }} />
            <div className="skeleton-block skeleton-shimmer" style={{ width: "90%", height: "12px", marginTop: "10px" }} />
            <div className="skeleton-block skeleton-shimmer" style={{ width: "80%", height: "12px", marginTop: "6px" }} />
            <div className="skeleton-footer">
              <div className="skeleton-block skeleton-shimmer" style={{ width: "50px", height: "10px" }} />
              <div className="skeleton-block skeleton-shimmer" style={{ width: "40px", height: "10px" }} />
              <div className="skeleton-block skeleton-shimmer" style={{ width: "40px", height: "10px" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
