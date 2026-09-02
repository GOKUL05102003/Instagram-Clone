import { useState } from "react";
import { formatTimeAgo, normalizeAssetPath, renderCaptionText } from "./utils/format";

function Post({
  posts,
  likedPostIds,
  savedPostIds,
  likedCommentIds,
  onToggleLike,
  onLikeFromDoubleTap,
  onToggleSave,
  onAddComment,
  onToggleCommentLike,
  onOpenPostModal,
  onHashtagClick,
  onShowToast,
}) {
  const [draftComments, setDraftComments] = useState({});
  const [burstPostId, setBurstPostId] = useState(null);
  const [burstKey, setBurstKey] = useState(0);

  if (!posts || posts.length === 0) {
    return (
      <div className="emptyState">
        <i className="bi bi-camera" />
        <p>No posts yet.</p>
      </div>
    );
  }

  const handleDoubleClick = (postId) => {
    onLikeFromDoubleTap(postId);
    setBurstPostId(postId);
    setBurstKey((k) => k + 1);
  };

  const handleSubmitComment = (e, postId) => {
    e.preventDefault();
    const text = (draftComments[postId] || "").trim();
    if (!text) return;
    onAddComment(postId, text);
    setDraftComments((prev) => ({ ...prev, [postId]: "" }));
  };

  return (
    <div className="postsList">
      {posts.map((post) => {
        const isLiked = likedPostIds.includes(post.id);
        const isSaved = savedPostIds.includes(post.id);
        const displayLikes = post.likesCount + (isLiked ? 1 : 0);
        const comments = post.comments || [];
        const previewComments = comments.slice(-2);
        const draft = draftComments[post.id] || "";

        return (
          <article key={post.id} className="postCard">
            <header className="postCard__header">
              <div className="postCard__user">
                <div className="postAvatarRing">
                  <div className="postAvatarRing__inner">
                    <img
                      src={normalizeAssetPath(post.user.avatar)}
                      alt={post.user.username}
                      className="postAvatarRing__img"
                    />
                  </div>
                </div>
                <div className="postCard__userText">
                  <div className="postCard__meta">
                    <span className="postCard__username">{post.user.username}</span>
                    {post.user.isVerified && (
                      <i
                        className="bi bi-patch-check-fill verifiedBadge"
                        title="Verified"
                        aria-label="Verified account"
                      />
                    )}
                    <span className="postCard__dot">•</span>
                    <span className="postCard__time">{formatTimeAgo(post.timestamp)}</span>
                  </div>
                  {post.user.subtitle && (
                    <span className="postCard__subtitle">{post.user.subtitle}</span>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="postCard__moreBtn"
                onClick={() => onShowToast("Link copied to clipboard")}
                aria-label="More options"
              >
                <i className="bi bi-three-dots" />
              </button>
            </header>

            <div
              className="postCard__mediaWrap"
              onDoubleClick={() => handleDoubleClick(post.id)}
            >
              <img
                src={normalizeAssetPath(post.mediaUrl)}
                alt={post.caption || `Post by ${post.user.username}`}
                className="postCard__img"
                draggable={false}
              />
              {burstPostId === post.id && (
                <i
                  key={burstKey}
                  className="bi bi-heart-fill heartBurst"
                  onAnimationEnd={() => setBurstPostId(null)}
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="postCard__actions">
              <div className="postCard__actionsLeft">
                <button
                  type="button"
                  className={`iconActionBtn ${isLiked ? "iconActionBtn--liked" : ""}`}
                  onClick={() => onToggleLike(post.id)}
                  aria-label={isLiked ? "Unlike" : "Like"}
                >
                  <i className={`bi ${isLiked ? "bi-heart-fill" : "bi-heart"}`} />
                </button>
                <button
                  type="button"
                  className="iconActionBtn"
                  onClick={() => onOpenPostModal(post.id)}
                  aria-label="Comment"
                >
                  <i className="bi bi-chat" />
                </button>
                <button
                  type="button"
                  className="iconActionBtn"
                  onClick={() => onShowToast("Post link copied")}
                  aria-label="Share post"
                >
                  <i className="bi bi-send" />
                </button>
              </div>

              <button
                type="button"
                className="iconActionBtn"
                onClick={() => {
                  onToggleSave(post.id);
                  if (!isSaved) onShowToast("Saved to your collection");
                }}
                aria-label={isSaved ? "Remove from saved" : "Save"}
              >
                <i className={`bi ${isSaved ? "bi-bookmark-fill" : "bi-bookmark"}`} />
              </button>
            </div>

            <div className="postCard__likes">
              {displayLikes.toLocaleString()} {displayLikes === 1 ? "like" : "likes"}
            </div>

            {post.caption && (
              <div className="postCard__caption">
                <span className="postCard__captionUser">{post.user.username}</span>
                {renderCaptionText(post.caption, onHashtagClick)}
              </div>
            )}

            {comments.length > 0 && (
              <button
                type="button"
                className="postCard__viewComments"
                onClick={() => onOpenPostModal(post.id)}
              >
                {comments.length === 1
                  ? "View 1 comment"
                  : `View all ${comments.length} comments`}
              </button>
            )}

            {previewComments.length > 0 && (
              <div className="postCard__comments">
                {previewComments.map((comment) => {
                  const commentLiked = likedCommentIds.includes(comment.id);
                  return (
                    <div key={comment.id} className="commentLine">
                      <div className="commentLine__body">
                        <span className="commentLine__user">{comment.username}</span>
                        <span>{comment.text}</span>
                      </div>
                      <button
                        type="button"
                        className={`commentLine__likeBtn ${
                          commentLiked ? "commentLine__likeBtn--liked" : ""
                        }`}
                        onClick={() => onToggleCommentLike(comment.id)}
                        aria-label="Like comment"
                      >
                        <i className={`bi ${commentLiked ? "bi-heart-fill" : "bi-heart"}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <form
              className="postCard__addComment"
              onSubmit={(e) => handleSubmitComment(e, post.id)}
            >
              <input
                type="text"
                placeholder="Add a comment..."
                value={draft}
                onChange={(e) =>
                  setDraftComments((prev) => ({
                    ...prev,
                    [post.id]: e.target.value,
                  }))
                }
              />
              {draft.trim().length > 0 && (
                <button type="submit" className="postCard__postBtn">
                  Post
                </button>
              )}
            </form>
          </article>
        );
      })}
    </div>
  );
}

export default Post;
