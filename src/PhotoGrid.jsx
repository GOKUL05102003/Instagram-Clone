import { normalizeAssetPath } from "./utils/format";

function PhotoGrid({ posts, likedPostIds, onOpenPostModal }) {
  return (
    <div className="photoGrid">
      {posts.map((post) => {
        const likes = post.likesCount + (likedPostIds.includes(post.id) ? 1 : 0);
        const commentsCount = (post.comments || []).length;
        return (
          <div
            key={post.id}
            className="photoGrid__item"
            onClick={() => onOpenPostModal(post.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenPostModal(post.id);
              }
            }}
          >
            <img
              src={normalizeAssetPath(post.mediaUrl)}
              alt={post.caption || post.user.username}
              className="photoGrid__img"
            />
            <div className="photoGrid__overlay">
              <span>
                <i className="bi bi-heart-fill" /> {likes.toLocaleString()}
              </span>
              <span>
                <i className="bi bi-chat-fill" /> {commentsCount}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PhotoGrid;
