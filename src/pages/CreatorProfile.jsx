import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import ContentCard from "../components/ContentCard.jsx";
import ContentViewer from "../components/ContentViewer.jsx";

export default function CreatorProfile() {
  const { creatorId } = useParams();
  const { getCreator, content, isSubscribed, subscribe, unsubscribe } = useApp();
  const [selected, setSelected] = useState(null);

  const creator = getCreator(creatorId);
  const creatorContent = useMemo(
    () => content.filter((c) => c.creatorId === creatorId).sort((a, b) => b.createdAt - a.createdAt),
    [content, creatorId]
  );
  const subscribed = isSubscribed(creatorId);

  return (
    <>
      <header className="page-header">
        <p style={{ margin: "0 0 8px" }}>
          <Link to="/subscribe" style={{ color: "var(--muted)" }}>
            ← All creators
          </Link>
        </p>
        <h1>{creator.name}</h1>
        <p>{creator.bio || "Exclusive images and videos for subscribers."}</p>
        <div className="creator-actions" style={{ marginTop: 14 }}>
          {subscribed ? (
            <>
              <span className="badge subscribed">Subscribed</span>
              <button type="button" className="btn btn-ghost" onClick={() => unsubscribe(creatorId)}>
                Cancel subscription
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => subscribe(creatorId)}>
              Subscribe to unlock content
            </button>
          )}
        </div>
      </header>

      {creatorContent.length === 0 ? (
        <div className="empty-state">
          <p>This creator has not published exclusive content yet.</p>
        </div>
      ) : (
        <section className="grid content-grid" aria-label={`${creator.name} content`}>
          {creatorContent.map((item) => (
            <ContentCard key={item.id} item={item} onOpen={setSelected} />
          ))}
        </section>
      )}

      {selected && <ContentViewer item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
