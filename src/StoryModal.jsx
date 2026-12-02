import { useEffect, useState } from "react";
import { normalizeAssetPath } from "./utils/format";

const STORY_DURATION_MS = 5000;

function StoryModal({ stories, activeIndex, onChangeIndex, onClose }) {
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const currentStory = stories[activeIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        if (activeIndex < stories.length - 1) {
          setProgress(0);
          onChangeIndex(activeIndex + 1);
        } else {
          onClose();
        }
      }
      if (e.key === "ArrowLeft" && activeIndex > 0) {
        setProgress(0);
        onChangeIndex(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, stories.length, onChangeIndex, onClose]);

  useEffect(() => {
    if (paused) return undefined;
    const stepMs = 50;
    const stepPercent = (stepMs / STORY_DURATION_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + stepPercent;
        if (next >= 100) {
          if (activeIndex < stories.length - 1) {
            onChangeIndex(activeIndex + 1);
          } else {
            onClose();
          }
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [activeIndex, paused, stories.length, onChangeIndex, onClose]);

  if (!currentStory) return null;

  const goPrev = () => {
    if (activeIndex > 0) {
      setProgress(0);
      onChangeIndex(activeIndex - 1);
    }
  };

  const goNext = () => {
    if (activeIndex < stories.length - 1) {
      setProgress(0);
      onChangeIndex(activeIndex + 1);
    } else {
      onClose();
    }
  };

  return (
    <div
      className="modalBackdrop modalBackdrop--dark"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Story viewer"
    >
      <button
        type="button"
        className="modalCloseBtn"
        onClick={onClose}
        aria-label="Close story"
      >
        <i className="bi bi-x-lg" />
      </button>

      {activeIndex > 0 && (
        <button
          type="button"
          className="storyNavBtn storyNavBtn--prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous story"
        >
          <i className="bi bi-chevron-left" />
        </button>
      )}

      <div
        className="storyModalCard"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="storyModalCard__top">
          <div className="storyProgressRow">
            {stories.map((s, idx) => {
              let width = "0%";
              if (idx < activeIndex) width = "100%";
              else if (idx === activeIndex) width = `${progress}%`;

              return (
                <div key={s.id} className="storyProgressTrack">
                  <div className="storyProgressFill" style={{ width }} />
                </div>
              );
            })}
          </div>

          <div className="storyModalCard__user">
            <div className="storyModalCard__userLeft">
              <img
                src={normalizeAssetPath(currentStory.userAvatar)}
                alt={currentStory.username}
                className="storyModalCard__avatar"
              />
              <span>{currentStory.username}</span>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play story" : "Pause story"}
              style={{ color: "#fff", fontSize: "18px" }}
            >
              <i className={`bi ${paused ? "bi-play-fill" : "bi-pause-fill"}`} />
            </button>
          </div>
        </div>

        <img
          src={normalizeAssetPath(currentStory.media || currentStory.userAvatar)}
          alt={`${currentStory.username}'s story`}
          className="storyModalCard__img"
        />
      </div>

      <button
        type="button"
        className="storyNavBtn storyNavBtn--next"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label="Next story"
      >
        <i className="bi bi-chevron-right" />
      </button>
    </div>
  );
}

export default StoryModal;
