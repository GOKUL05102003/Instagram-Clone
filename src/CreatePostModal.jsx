import { useState } from "react";
import { SAMPLE_UPLOAD_PHOTOS } from "./data/instagramData";
import { normalizeAssetPath } from "./utils/format";

function CreatePostModal({ onCreatePost, onClose }) {
  const [selectedImage, setSelectedImage] = useState(SAMPLE_UPLOAD_PHOTOS[0]);
  const [caption, setCaption] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSelectedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedImage) return;
    onCreatePost({
      mediaUrl: selectedImage,
      caption: caption.trim(),
    });
    onClose();
  };

  return (
    <div
      className="modalBackdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Create new post"
    >
      <div className="createModal" onClick={(e) => e.stopPropagation()}>
        <div className="createModal__header">
          <button
            type="button"
            onClick={onClose}
            style={{ color: "var(--text-secondary)", fontSize: "14px", fontWeight: 500 }}
          >
            Cancel
          </button>
          <span>Create new post</span>
          <button
            type="button"
            className="textActionBlue"
            style={{ fontSize: "14px" }}
            onClick={handleSubmit}
          >
            Share
          </button>
        </div>

        <form className="createModal__body" onSubmit={handleSubmit}>
          <img
            src={normalizeAssetPath(selectedImage)}
            alt="Post preview"
            className="createModal__preview"
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
              Choose a photo or upload your own:
            </span>
            <label className="btnSecondary" style={{ cursor: "pointer", fontSize: "12px" }}>
              Upload photo
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </label>
          </div>

          <div className="createModal__samples">
            {SAMPLE_UPLOAD_PHOTOS.map((src, idx) => (
              <button
                key={idx}
                type="button"
                className={`sampleThumb ${
                  selectedImage === src ? "sampleThumb--selected" : ""
                }`}
                onClick={() => setSelectedImage(src)}
              >
                <img src={src} alt={`Sample ${idx + 1}`} />
              </button>
            ))}
          </div>

          <textarea
            className="createModal__textarea"
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          <button type="submit" className="btnPrimary">
            Share Post
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePostModal;
