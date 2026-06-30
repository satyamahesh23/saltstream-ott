import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import ContentCard from "../components/ContentCard.jsx";
import ContentViewer from "../components/ContentViewer.jsx";

export default function Home() {
  const { content, subscriptions } = useApp();
  const [selected, setSelected] = useState(null);

  const sorted = [...content].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <>
      <header className="page-header">
        <h1>Exclusive creator content</h1>
        <p>
          Browse images and videos from creators. Locked items require an active subscription
          to view full media.
        </p>
        <div className="stats-row">
          <span className="stat-chip">{content.length} uploads</span>
          <span className="stat-chip">{subscriptions.length} active subscriptions</span>
        </div>
      </header>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <p>No content yet. Switch to Creator mode and upload from the studio.</p>
        </div>
      ) : (
        <section className="grid content-grid" aria-label="Content feed">
          {sorted.map((item) => (
            <ContentCard key={item.id} item={item} onOpen={setSelected} />
          ))}
        </section>
      )}

      {selected && <ContentViewer item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
