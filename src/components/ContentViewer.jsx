import { useApp } from "../context/AppContext.jsx";
import Paywall from "./Paywall.jsx";

export default function ContentViewer({ item, onClose }) {
  const { canView, subscribe } = useApp();
  const unlocked = canView(item);

  if (!item) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="content-title"
      >
        <div className="modal-header">
          <h2 id="content-title">{item.title}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="modal-body">
          <p style={{ margin: 0, color: "var(--muted)" }}>
            {item.creatorName} · {item.type === "video" ? "Video" : "Image"}
          </p>
          {item.description && <p style={{ margin: 0 }}>{item.description}</p>}

          {unlocked ? (
            <div className="media-viewer">
              {item.type === "video" ? (
                <video src={item.mediaUrl} controls playsInline />
              ) : (
                <img src={item.mediaUrl} alt={item.title} />
              )}
            </div>
          ) : (
            <Paywall
              creatorName={item.creatorName}
              creatorId={item.creatorId}
              onSubscribe={() => subscribe(item.creatorId)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
