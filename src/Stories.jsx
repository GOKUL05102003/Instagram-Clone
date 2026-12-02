import { useRef, useState } from "react";
import { normalizeAssetPath } from "./utils/format";

function Stories({ stories, seenStoryIds, onOpenStory }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);

  const handleScroll = () => {
    if (!trackRef.current) return;
    setCanScrollLeft(trackRef.current.scrollLeft > 12);
  };

  const scrollBy = (offset) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  if (!stories || stories.length === 0) return null;

  return (
    <section className="storiesSection" aria-label="Stories">
      {canScrollLeft && (
        <button
          type="button"
          className="storiesScrollBtn storiesScrollBtn--left"
          onClick={() => scrollBy(-260)}
          aria-label="Previous stories"
        >
          <i className="bi bi-chevron-left" />
        </button>
      )}

      <div
        ref={trackRef}
        className="storiesTrack"
        onScroll={handleScroll}
      >
        {stories.map((str, idx) => {
          const isSeen = seenStoryIds.includes(str.id);
          const ringClass = str.isStory
            ? isSeen
              ? "storyRing--seen"
              : "storyRing--active"
            : "storyRing--none";

          return (
            <button
              key={str.id}
              type="button"
              className="storyItem"
              onClick={() => onOpenStory(idx)}
            >
              <div className={`storyRing ${ringClass}`}>
                <div className="storyRing__inner">
                  <img
                    src={normalizeAssetPath(str.userAvatar)}
                    alt={str.username}
                    className="storyRing__avatar"
                  />
                </div>
              </div>
              <span
                className={`storyItem__name ${isSeen ? "storyItem__name--seen" : ""}`}
              >
                {str.username}
              </span>
            </button>
          );
        })}
      </div>

      {stories.length > 5 && (
        <button
          type="button"
          className="storiesScrollBtn storiesScrollBtn--right"
          onClick={() => scrollBy(260)}
          aria-label="More stories"
        >
          <i className="bi bi-chevron-right" />
        </button>
      )}
    </section>
  );
}

export default Stories;
