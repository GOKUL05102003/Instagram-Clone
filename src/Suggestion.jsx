import { normalizeAssetPath } from "./utils/format";

const FOOTER_LINKS = [
  "About",
  "Help",
  "Press",
  "API",
  "Jobs",
  "Privacy",
  "Terms",
  "Locations",
  "Language",
  "Meta Verified",
];

function Suggestion({
  profile,
  suggestions,
  followedUserIds,
  onToggleFollow,
  onOpenProfile,
  onShowToast,
}) {
  return (
    <aside className="suggestionBox" aria-label="Account suggestions">
      {profile && (
        <div className="suggestionProfile">
          <div
            className="suggestionUser"
            onClick={onOpenProfile}
            style={{ cursor: "pointer" }}
          >
            <img
              src={normalizeAssetPath(profile.avatar)}
              alt={profile.username}
              className="suggestionUser__avatar"
            />
            <div className="suggestionUser__info">
              <span className="suggestionUser__username">{profile.username}</span>
              <span className="suggestionUser__sub">{profile.fullName}</span>
            </div>
          </div>
          <button
            type="button"
            className="textActionBlue"
            onClick={() => onShowToast("Account switching coming soon")}
          >
            Switch
          </button>
        </div>
      )}

      <div className="suggestionHeader">
        <span className="suggestionHeader__title">Your suggestions</span>
        <button
          type="button"
          className="suggestionHeader__seeAll"
          onClick={() => onShowToast("Showing all suggestions")}
        >
          See all
        </button>
      </div>

      <div className="suggestionList">
        {suggestions.map((sug) => {
          const isFollowing = followedUserIds.includes(sug.id);
          return (
            <div key={sug.id} className="suggestionRow">
              <div className="suggestionUser">
                <img
                  src={normalizeAssetPath(sug.avatar)}
                  alt={sug.displayName || sug.username}
                  className="suggestionUser__avatar"
                />
                <div className="suggestionUser__info">
                  <div className="suggestionUser__nameRow">
                    <span className="suggestionUser__username">
                      {sug.displayName || sug.username}
                    </span>
                    {sug.isVerified && (
                      <i
                        className="bi bi-patch-check-fill verifiedBadge"
                        title="Verified"
                        aria-label="Verified account"
                      />
                    )}
                  </div>
                  <span className="suggestionUser__sub suggestionUser__sub--small">
                    {sug.subtitle || "Your suggestion"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={isFollowing ? "textActionMuted" : "textActionBlue"}
                onClick={() => onToggleFollow(sug.id)}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          );
        })}
      </div>

      <footer className="suggestionFooter">
        <div className="suggestionFooter__links">
          {FOOTER_LINKS.map((label, idx) => (
            <span key={label}>
              {label}
              {idx < FOOTER_LINKS.length - 1 ? " ·" : ""}
            </span>
          ))}
        </div>
        <div>© 2026 INSTAGRAM FROM META</div>
      </footer>
    </aside>
  );
}

export default Suggestion;
