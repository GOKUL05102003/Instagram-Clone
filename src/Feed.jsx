import Post from "./Post";
import Stories from "./Stories";

function Feed({
  stories,
  seenStoryIds,
  onOpenStory,
  posts,
  activeHashtag,
  onClearHashtag,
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
  return (
    <div className="feedColumn">
      <Stories
        stories={stories}
        seenStoryIds={seenStoryIds}
        onOpenStory={onOpenStory}
      />

      {activeHashtag && (
        <div
          style={{
            width: "100%",
            maxWidth: "470px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 14px",
            marginBottom: "16px",
            borderRadius: "8px",
            backgroundColor: "var(--bg-input)",
          }}
        >
          <span>
            Filtering by <strong>{activeHashtag}</strong>
          </span>
          <button
            type="button"
            className="textActionBlue"
            onClick={onClearHashtag}
          >
            Clear
          </button>
        </div>
      )}

      <Post
        posts={posts}
        likedPostIds={likedPostIds}
        savedPostIds={savedPostIds}
        likedCommentIds={likedCommentIds}
        onToggleLike={onToggleLike}
        onLikeFromDoubleTap={onLikeFromDoubleTap}
        onToggleSave={onToggleSave}
        onAddComment={onAddComment}
        onToggleCommentLike={onToggleCommentLike}
        onOpenPostModal={onOpenPostModal}
        onHashtagClick={onHashtagClick}
        onShowToast={onShowToast}
      />
    </div>
  );
}

export default Feed;
