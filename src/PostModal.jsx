import { useEffect, useState } from "react";
import { formatTimeAgo, normalizeAssetPath, renderCaptionText } from "./utils/format";

function PostModal({
  post,
  isLiked,
  isSaved,
  likedCommentIds,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onToggleCommentLike,
  onHashtagClick,
  onClose,
}) {
  const [commentDraft, setCommentDraft] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!post) return null;

  const displayLikes = post.likesCount + (isLiked ? 1 : 0);
  const comments = post.comments || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = commentDraft.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentDraft("");
  };

  return (
    <div
      className="modalBackdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Post details"
    >
      <button
        type="button"
        className="modalCloseBtn"
        onClick={onClose}
        aria-label="Close post"
      >
        <i className="bi bi-x-lg" />
      </button>

      <div className="postModal" onClick={(e) => e.stopPropagation()}>
        <div className="postModal__media">
          <img
            src={normalizeAssetPath(post.mediaUrl)}
            alt={post.caption || "Post"}
          />
        </div>

        <div className="postModal__side">
          <div className="postModal__header">
            <div className="postCard__user">
              <div className="postAvatarRing postAvatarRing--small">
                <div className="postAvatarRing__inner">
                  <img
                    src={normalizeAssetPath(post.user.avatar)}
                    alt={post.user.username}
                    className="postAvatarRing__img"
                  />
                </div>
              </div>
              <span className="postCard__username">{post.user.username}</span>
            </div>
            <span className="postCard__time">{formatTimeAgo(post.timestamp)}</span>
          </div>

          <div className="postModal__comments">
            {post.caption && (
              <div className="modalCommentItem">
                <img
                  src={normalizeAssetPath(post.user.avatar)}
                  alt={post.user.username}
                  className="modalCommentItem__avatar"
                />
                <div className="commentLine__body">
                  <span className="commentLine__user">{post.user.username}</span>
                  <span>
                    {renderCaptionText(post.caption, (tag) => {
                      onHashtagClick(tag);
                      onClose();
                    })}
                  </span>
                </div>
              </div>
            )}

            {comments.length === 0 ? (
              <div className="emptyState" style={{ padding: "36px 12px" }}>
                <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                  No comments yet.
                </p>
                <p>Start the conversation.</p>
              </div>
            ) : (
              comments.map((c) => {
                const liked = likedCommentIds.includes(c.id);
                return (
                  <div key={c.id} className="modalCommentItem">
                    <img
                      src={normalizeAssetPath(c.userAvatar || post.user.avatar)}
                      alt={c.username}
                      className="modalCommentItem__avatar"
                    />
                    <div className="commentLine__body">
                      <span className="commentLine__user">{c.username}</span>
                      <span>{c.text}</span>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "var(--text-secondary)",
                          marginTop: "4px",
                        }}
                      >
                        {formatTimeAgo(c.timestamp)}
                        {c.likesCount + (liked ? 1 : 0) > 0 &&
                          ` · ${c.likesCount + (liked ? 1 : 0)} likes`}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`commentLine__likeBtn ${
                        liked ? "commentLine__likeBtn--liked" : ""
                      }`}
                      onClick={() => onToggleCommentLike(c.id)}
                      aria-label="Like comment"
                    >
                      <i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`} />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="postModal__footer">
            <div className="postCard__actions" style={{ paddingTop: 0 }}>
              <div className="postCard__actionsLeft">
                <button
                  type="button"
                  className={`iconActionBtn ${isLiked ? "iconActionBtn--liked" : ""}`}
                  onClick={() => onToggleLike(post.id)}
                  aria-label={isLiked ? "Unlike" : "Like"}
                >
                  <i className={`bi ${isLiked ? "bi-heart-fill" : "bi-heart"}`} />
                </button>
                <button type="button" className="iconActionBtn" aria-label="Comment">
                  <i className="bi bi-chat" />
                </button>
              </div>
              <button
                type="button"
                className="iconActionBtn"
                onClick={() => onToggleSave(post.id)}
                aria-label={isSaved ? "Unsave" : "Save"}
              >
                <i className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`} />
              </button>
            </div>

            <div className="postCard__likes">
              {displayLikes.toLocaleString()} {displayLikes === 1 ? "like" : "likes"}
            </div>

            <form
              className="postCard__addComment"
              style={{
                borderTop: "1px solid var(--border-subtle)",
                paddingTop: "8px",
                marginTop: "8px",
              }}
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                placeholder="Add a comment..."
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
              />
              <button
                type="submit"
                className="postCard__postBtn"
                disabled={!commentDraft.trim()}
                style={{ opacity: commentDraft.trim() ? 1 : 0.4 }}
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostModal;
