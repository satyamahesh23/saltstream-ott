import { useApp } from "../context/AppContext.jsx";

export default function ContentCard({ item, onOpen }) {
  const { canView, isSubscribed } = useApp();
  const unlocked = canView(item);

  return (
    <article
      className="card content-card"
      onClick={() => onOpen(item)}
      onKeyDown={(e) => e.key === "Enter" && onOpen(item)}
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.title}`}
    >
      <div className={`thumb-wrap${unlocked ? "" : " locked"}`}>
        <img src={item.thumbnailUrl || item.mediaUrl} alt="" loading="lazy" />
        <span className="badge type-pill">{item.type === "video" ? "Video" : "Image"}</span>
        {!unlocked && (
          <div className="lock-overlay">
            <span className="lock-pill">🔒 Subscribe to unlock</span>
          </div>
        )}
      </div>
      <div className="content-meta">
        <h3>{item.title}</h3>
        <p>by {item.creatorName}</p>
        <div>
          {isSubscribed(item.creatorId) ? (
            <span className="badge subscribed">Subscribed</span>
          ) : (
            <span className="badge locked">Members only</span>
          )}
        </div>
      </div>
    </article>
  );
}
