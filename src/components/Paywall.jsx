import { Link } from "react-router-dom";

export default function Paywall({ creatorName, creatorId, onSubscribe }) {
  return (
    <div className="paywall-box">
      <h3>Exclusive content</h3>
      <p>
        Subscribe to <strong>{creatorName}</strong> to view this{" "}
        {creatorId ? "creator's uploads" : "content"}.
      </p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button type="button" className="btn btn-primary" onClick={onSubscribe}>
          Subscribe now
        </button>
        {creatorId && (
          <Link to={`/creator/${creatorId}`} className="btn btn-ghost">
            View creator
          </Link>
        )}
      </div>
    </div>
  );
}
