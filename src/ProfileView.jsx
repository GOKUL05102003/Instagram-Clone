import PhotoGrid from "./PhotoGrid";
import { normalizeAssetPath } from "./utils/format";

function ProfileView({
  profile,
  posts,
  savedPostIds,
  likedPostIds,
  profileTab,
  onChangeProfileTab,
  onOpenPostModal,
  onShowToast,
}) {
  if (!profile) {
    return (
      <div className="pageContainer">
        <p style={{ color: "var(--text-secondary)" }}>Loading profile...</p>
      </div>
    );
  }

  const userPosts = posts.filter((p) => p.user.username === profile.username);
  const savedPosts = posts.filter((p) => savedPostIds.includes(p.id));
  const displayedPosts = profileTab === "saved" ? savedPosts : userPosts;

  return (
    <div className="pageContainer">
      <header className="profileHeader">
        <div className="profileHeader__avatarWrap">
          <img
            src={normalizeAssetPath(profile.avatar)}
            alt={profile.username}
            className="profileHeader__avatar"
          />
        </div>

        <div className="profileHeader__info">
          <div className="profileHeader__topRow">
            <h1 className="profileHeader__username">{profile.username}</h1>
            <button
              type="button"
              className="btnSecondary"
              onClick={() => onShowToast("Edit profile coming soon")}
            >
              Edit profile
            </button>
            <button
              type="button"
              className="btnSecondary"
              onClick={() => onShowToast("View archive")}
            >
              View archive
            </button>
          </div>

          <div className="profileHeader__stats">
            <span>
              <strong>{Math.max(profile.postsCount || 0, userPosts.length)}</strong> posts
            </span>
            <span>
              <strong>{profile.followersCount}</strong> followers
            </span>
            <span>
              <strong>{profile.followingCount}</strong> following
            </span>
          </div>

          <div className="profileHeader__bio">
            <strong>{profile.fullName}</strong>
            <span>{profile.bio}</span>
          </div>
        </div>
      </header>

      <div className="profileTabs">
        <button
          type="button"
          className={`profileTab ${profileTab === "posts" ? "profileTab--active" : ""}`}
          onClick={() => onChangeProfileTab("posts")}
        >
          <i className="bi bi-grid-3x3" />
          <span>POSTS</span>
        </button>
        <button
          type="button"
          className={`profileTab ${profileTab === "saved" ? "profileTab--active" : ""}`}
          onClick={() => onChangeProfileTab("saved")}
        >
          <i className="bi bi-bookmark" />
          <span>SAVED</span>
        </button>
      </div>

      {displayedPosts.length > 0 ? (
        <PhotoGrid
          posts={displayedPosts}
          likedPostIds={likedPostIds}
          onOpenPostModal={onOpenPostModal}
        />
      ) : (
        <div className="emptyState">
          <i className={`bi ${profileTab === "saved" ? "bi-bookmark" : "bi-camera"}`} />
          <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>
            {profileTab === "saved" ? "Save" : "Share Photos"}
          </p>
          <p>
            {profileTab === "saved"
              ? "Save photos and videos that you want to see again."
              : "When you share photos, they will appear on your profile."}
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileView;
