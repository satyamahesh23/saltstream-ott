import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function CreatorStudio() {
  const { user, addContent, removeContent, myContent } = useApp();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("image");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState("");

  if (user.role !== "creator") {
    return <Navigate to="/" replace />;
  }

  async function handleFile(selected) {
    if (!selected) return;

    const isImage = selected.type.startsWith("image/");
    const isVideo = selected.type.startsWith("video/");
    if (!isImage && !isVideo) {
      setStatus("Please upload an image or video file.");
      return;
    }

    if (selected.size > 8 * 1024 * 1024) {
      setStatus("Demo limit: files must be under 8 MB.");
      return;
    }

    const dataUrl = await readFileAsDataUrl(selected);
    setFile(selected);
    setPreviewUrl(dataUrl);
    setType(isVideo ? "video" : "image");
    setStatus("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setStatus("Title is required.");
      return;
    }
    if (!previewUrl) {
      setStatus("Upload an image or video first.");
      return;
    }

    addContent({
      title: title.trim(),
      description: description.trim(),
      type,
      mediaUrl: previewUrl,
      thumbnailUrl: type === "image" ? previewUrl : previewUrl,
    });

    setTitle("");
    setDescription("");
    setFile(null);
    setPreviewUrl("");
    setStatus("Upload published. Subscribers can now view it.");
  }

  return (
    <>
      <header className="page-header">
        <h1>Creator Studio</h1>
        <p>
          Upload exclusive images and videos. All uploads are marked members-only and hidden
          from non-subscribers.
        </p>
      </header>

      <div className="studio-layout">
        <section className="card form-card">
          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Behind the scenes: Episode 4"
                maxLength={120}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What subscribers will see..."
              />
            </div>

            <div className="field">
              <label>Media upload</label>
              <label
                className={`upload-zone${dragOver ? " is-dragover" : ""}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
              >
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <p style={{ margin: "0 0 6px" }}>
                  <strong>Drop image or video</strong> or click to browse
                </p>
                <p style={{ margin: 0, fontSize: "0.85rem" }}>
                  {file ? file.name : "PNG, JPG, MP4, WebM · max 8 MB (demo)"}
                </p>
              </label>

              {previewUrl && (
                <div className="preview-box">
                  {type === "video" ? (
                    <video src={previewUrl} controls muted />
                  ) : (
                    <img src={previewUrl} alt="Upload preview" />
                  )}
                </div>
              )}
            </div>

            {status && <p style={{ margin: 0, color: "var(--muted)" }}>{status}</p>}

            <button type="submit" className="btn btn-primary">
              Publish exclusive content
            </button>
          </form>
        </section>

        <section>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Your uploads</h2>
          {myContent.length === 0 ? (
            <div className="empty-state">
              <p>No uploads yet. Publish your first exclusive piece.</p>
            </div>
          ) : (
            <div className="grid" style={{ gap: 12 }}>
              {myContent.map((item) => (
                <article key={item.id} className="card card-body">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div>
                      <h3 style={{ margin: "0 0 4px", fontSize: "1rem" }}>{item.title}</h3>
                      <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.875rem" }}>
                        {item.type} · members only
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => removeContent(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
