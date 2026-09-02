import { useState } from "react";
import { formatTimeAgo, normalizeAssetPath } from "./utils/format";

function SideDrawer({
  mode,
  posts,
  suggestions,
  followedUserIds,
  onToggleFollow,
  onOpenPostModal,
  onClose,
}) {
  const [query, setQuery] = useState("");

  if (!mode) return null;

  const trimmed = query.trim().toLowerCase();
  const matchedUsers = suggestions.filter((u) =>
    u.username.toLowerCase().includes(trimmed)
  );
  const matchedPosts = posts.filter(
    (p) =>
      p.caption?.toLowerCase().includes(trimmed) ||
      p.user.username.toLowerCase().includes(trimmed)
  );

  // Build activity items from post comments
  const notifications = posts.flatMap((post) =>
    (post.comments || []).map((c) => ({
      id: `${post.id}-${c.id}`,
      postId: post.id,
      username: c.username,
      avatar: c.userAvatar || post.user.avatar,
      text: `commented: "${c.text}"`,
      timestamp: c.timestamp,
      thumb: post.mediaUrl,
    }))
  );

  return (
    <>
      <div className="drawerBackdrop" onClick={onClose} aria-hidden="true" />
      <aside className="sideDrawer" aria-label={mode === "search" ? "Search" : "Notifications"}>
        <div className="sideDrawer__header">
          <h2 className="sideDrawer__title">
            {mode === "search" ? "Search" : "Notifications"}
          </h2>

          {mode === "search" && (
            <div className="searchBox">
              <i className="bi bi-search" style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                placeholder="Search users or #hashtags"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              {query && (
                <button
                  type="button"
                  className="searchBox__clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-circle-fill" />
                </button>
              )}
            </div>
          )}
        </div>

        <div className="sideDrawer__body">
          {mode === "search" ? (
            <>
              {matchedUsers.map((user) => (
                <div key={user.id} className="drawerRow">
                  <div className="drawerRow__left">
                    <img
                      src={normalizeAssetPath(user.avatar)}
                      alt={user.username}
                      className="drawerRow__avatar"
                    />
                    <div className="drawerRow__text">
                      <span className="drawerRow__name">{user.username}</span>
                      <span className="drawerRow__sub">Suggested account</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={
                      followedUserIds.includes(user.id)
                        ? "textActionMuted"
                        : "textActionBlue"
                    }
                    onClick={() => onToggleFollow(user.id)}
                  >
                    {followedUserIds.includes(user.id) ? "Following" : "Follow"}
                  </button>
                </div>
              ))}

              {trimmed &&
                matchedPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    className="drawerRow"
                    onClick={() => {
                      onOpenPostModal(post.id);
                      onClose();
                    }}
                  >
                    <div className="drawerRow__left">
                      <img
                        src={normalizeAssetPath(post.mediaUrl)}
                        alt={post.caption}
                        className="drawerRow__thumb"
                      />
                      <div className="drawerRow__text">
                        <span className="drawerRow__name">{post.user.username}</span>
                        <span className="drawerRow__sub">{post.caption}</span>
                      </div>
                    </div>
                  </button>
                ))}

              {matchedUsers.length === 0 && matchedPosts.length === 0 && (
                <div className="emptyState">
                  <p>No results found.</p>
                </div>
              )}
            </>
          ) : (
            <>
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="drawerRow"
                  onClick={() => {
                    onOpenPostModal(n.postId);
                    onClose();
                  }}
                >
                  <div className="drawerRow__left">
                    <img
                      src={normalizeAssetPath(n.avatar)}
                      alt={n.username}
                      className="drawerRow__avatar"
                    />
                    <div className="drawerRow__text">
                      <span style={{ fontSize: "14px", whiteSpace: "normal" }}>
                        <strong>{n.username}</strong> {n.text}{" "}
                        <span style={{ color: "var(--text-secondary)" }}>
                          {formatTimeAgo(n.timestamp)}
                        </span>
                      </span>
                    </div>
                  </div>
                  <img
                    src={normalizeAssetPath(n.thumb)}
                    alt="Post"
                    className="drawerRow__thumb"
                  />
                </button>
              ))}
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export default SideDrawer;
