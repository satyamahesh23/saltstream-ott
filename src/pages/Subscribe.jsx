import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Subscribe() {
  const { creators, isSubscribed, subscribe, unsubscribe, content } = useApp();

  return (
    <>
      <header className="page-header">
        <h1>Subscribe to creators</h1>
        <p>
          Pick a creator to unlock their exclusive images and videos across the platform.
        </p>
      </header>

      <section className="grid creator-grid" aria-label="Creators">
        {creators.map((creator) => {
          const subscribed = isSubscribed(creator.id);
          const uploadCount = content.filter((c) => c.creatorId === creator.id).length;

          return (
            <article key={creator.id} className="card creator-card">
              <div>
                <h3>{creator.name}</h3>
                <p>{creator.handle}</p>
              </div>
              <p>{creator.bio}</p>
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.875rem" }}>
                {uploadCount} exclusive upload{uploadCount === 1 ? "" : "s"}
              </p>
              <div className="creator-actions">
                {subscribed ? (
                  <>
                    <span className="badge subscribed">Subscribed</span>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => unsubscribe(creator.id)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => subscribe(creator.id)}
                  >
                    Subscribe · $4.99/mo
                  </button>
                )}
                <Link to={`/creator/${creator.id}`} className="btn">
                  View profile
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </>
  );
}
