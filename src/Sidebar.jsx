import { useState } from "react";
import textLogo from "./assets/textlogo.jpg";

const MAIN_NAV = [
  { id: "home", label: "Home", icon: "bi-house-door", activeIcon: "bi-house-door-fill", kind: "tab" },
  { id: "reels", label: "Reels", icon: "bi-play-btn", activeIcon: "bi-play-btn-fill", kind: "tab" },
  { id: "messages", label: "Messages", icon: "bi-send", activeIcon: "bi-send-fill", kind: "tab", countBadge: 4 },
  { id: "search", label: "Search", icon: "bi-search", activeIcon: "bi-search", kind: "drawer" },
  { id: "notifications", label: "Notifications", icon: "bi-heart", activeIcon: "bi-heart-fill", kind: "drawer", dotBadge: true },
  { id: "explore", label: "Explore", icon: "bi-compass", activeIcon: "bi-compass-fill", kind: "tab" },
];

function Sidebar({
  activeTab,
  activeDrawer,
  isCompact,
  profile,
  theme,
  onNavigate,
  onToggleDrawer,
  onOpenCreate,
  onToggleTheme,
  onSelectSaved,
}) {
  const [moreOpen, setMoreOpen] = useState(false);

  const handleItemClick = (item) => {
    setMoreOpen(false);
    if (item.kind === "drawer") {
      onToggleDrawer(item.id);
    } else {
      onNavigate(item.id);
    }
  };

  const isItemActive = (item) => {
    if (item.kind === "drawer") return activeDrawer === item.id;
    return !activeDrawer && activeTab === item.id;
  };

  return (
    <>
      <aside className={`sidebar ${isCompact ? "sidebar--compact" : ""}`}>
        <div>
          <button
            type="button"
            className="sidebar__logoBtn"
            onClick={() => onNavigate("home")}
            aria-label="Instagram Home"
            title="Instagram"
          >
            <i className="bi bi-instagram sidebar__logoIcon" aria-hidden="true" />
          </button>

          <nav className="sidebar__nav" aria-label="Main navigation">
            {MAIN_NAV.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`navItem ${active ? "navItem--active" : ""}`}
                  onClick={() => handleItemClick(item)}
                  title={item.label}
                >
                  <span className="navItem__iconWrap">
                    <i
                      className={`bi ${active ? item.activeIcon : item.icon} navItem__icon`}
                      aria-hidden="true"
                    />
                    {item.countBadge && (
                      <span className="navItem__countBadge">{item.countBadge}</span>
                    )}
                    {item.dotBadge && <span className="navItem__dotBadge" />}
                  </span>
                  <span className="navItem__label">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              className={`navItem ${!activeDrawer && activeTab === "profile" ? "navItem--active" : ""}`}
              onClick={() => {
                setMoreOpen(false);
                onNavigate("profile");
              }}
              title="Profile"
            >
              <span className="navItem__iconWrap">
                {profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.username}
                    className="navItem__avatar"
                  />
                ) : (
                  <i className="bi bi-person-circle navItem__icon" aria-hidden="true" />
                )}
              </span>
              <span className="navItem__label">Profile</span>
            </button>

            <div className="sidebar__sectionLabel">Create new</div>

            <button
              type="button"
              className="navItem"
              onClick={() => {
                setMoreOpen(false);
                onOpenCreate();
              }}
              title="Create Post"
            >
              <span className="navItem__iconWrap">
                <i className="bi bi-plus-square navItem__icon" aria-hidden="true" />
              </span>
              <span className="navItem__label">Post</span>
            </button>
          </nav>
        </div>

        <div className="sidebar__bottom">
          {moreOpen && (
            <div className="morePopover" role="menu">
              <button
                type="button"
                className="morePopover__item"
                onClick={() => {
                  onToggleTheme();
                  setMoreOpen(false);
                }}
              >
                <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon"}`} />
                <span>Switch appearance ({theme === "dark" ? "Light" : "Dark"})</span>
              </button>
              <button
                type="button"
                className="morePopover__item"
                onClick={() => {
                  onSelectSaved();
                  setMoreOpen(false);
                }}
              >
                <i className="bi bi-bookmark" />
                <span>Saved</span>
              </button>
              <div className="morePopover__divider" />
              <button
                type="button"
                className="morePopover__item"
                onClick={() => setMoreOpen(false)}
              >
                <i className="bi bi-gear" />
                <span>Settings</span>
              </button>
            </div>
          )}

          <a
            href="https://www.threads.net"
            target="_blank"
            rel="noreferrer"
            className="navItem"
            title="Threads"
          >
            <span className="navItem__iconWrap">
              <i className="bi bi-threads navItem__icon" aria-hidden="true" />
            </span>
            <span className="navItem__label">Threads</span>
          </a>

          <button
            type="button"
            className={`navItem ${moreOpen ? "navItem--active" : ""}`}
            onClick={() => setMoreOpen((prev) => !prev)}
            title="More"
          >
            <span className="navItem__iconWrap">
              <i className="bi bi-list navItem__icon" aria-hidden="true" />
            </span>
            <span className="navItem__label">More</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="mobileHeader">
        <div className="mobileHeader__brand" onClick={() => onNavigate("home")}>
          <img
            src={textLogo}
            alt="Instagram"
            style={{
              height: "28px",
              objectFit: "contain",
              mixBlendMode: theme === "dark" ? "screen" : "multiply",
              filter: theme === "dark" ? "invert(1)" : "none",
            }}
          />
        </div>
        <div className="mobileHeader__actions">
          <button type="button" onClick={onOpenCreate} aria-label="Create post">
            <i className="bi bi-plus-square" />
          </button>
          <button
            type="button"
            onClick={() => onToggleDrawer("notifications")}
            aria-label="Notifications"
          >
            <i className="bi bi-heart" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="mobileNav" aria-label="Mobile navigation">
        <button
          type="button"
          className="mobileNav__btn"
          onClick={() => onNavigate("home")}
          aria-label="Home"
        >
          <i className={`bi ${activeTab === "home" ? "bi-house-door-fill" : "bi-house-door"}`} />
        </button>
        <button
          type="button"
          className="mobileNav__btn"
          onClick={() => onToggleDrawer("search")}
          aria-label="Search"
        >
          <i className="bi bi-search" />
        </button>
        <button
          type="button"
          className="mobileNav__btn"
          onClick={() => onNavigate("reels")}
          aria-label="Reels"
        >
          <i className="bi bi-play-btn" />
        </button>
        <button
          type="button"
          className="mobileNav__btn"
          onClick={() => onNavigate("messages")}
          aria-label="Messages"
        >
          <i className="bi bi-send" />
        </button>
        <button
          type="button"
          className="mobileNav__btn"
          onClick={() => onNavigate("profile")}
          aria-label="Profile"
        >
          {profile?.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.username}
              className="navItem__avatar"
            />
          ) : (
            <i className="bi bi-person-circle" />
          )}
        </button>
      </nav>
    </>
  );
}

export default Sidebar;
