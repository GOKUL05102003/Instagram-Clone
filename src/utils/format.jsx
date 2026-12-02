/**
 * Normalizes relative asset paths so they resolve cleanly from any route.
 */
export function normalizeAssetPath(path) {
  if (!path) return "";
  if (path.startsWith("/") || path.startsWith("http") || path.startsWith("data:") || path.startsWith("blob:")) {
    return path;
  }
  return `/${path.replace(/\\/g, "/")}`;
}

/**
 * Formats an ISO timestamp into Instagram-style short relative time (e.g. "2h", "3d", "4w").
 */
export function formatTimeAgo(isoString) {
  if (!isoString) return "1h";
  const date = new Date(isoString);
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  const weeks = Math.floor(days / 7);
  if (weeks < 52) return `${weeks}w`;
  const years = Math.floor(weeks / 52);
  return `${years}y`;
}

/**
 * Renders caption text with clickable/highlighted #hashtags and @mentions.
 */
export function renderCaptionText(text, onTagClick) {
  if (!text) return null;
  const parts = text.split(/(#[a-zA-Z0-9_]+|@[a-zA-Z0-9_.]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("#") || part.startsWith("@")) {
      return (
        <span
          key={idx}
          className="postCard__hashtag"
          onClick={() => onTagClick?.(part)}
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}
