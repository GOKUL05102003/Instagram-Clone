import { useEffect, useRef, useState } from "react";
import "./App.css";
import CreatePostModal from "./CreatePostModal";
import {
  INITIAL_FOLLOWED_IDS,
  INITIAL_MESSAGES,
  INITIAL_POSTS,
  INITIAL_PROFILE,
  INITIAL_STORIES,
  INITIAL_SUGGESTIONS,
} from "./data/instagramData";
import ExploreView from "./ExploreView";
import Feed from "./Feed";
import MessagesView from "./MessagesView";
import PostModal from "./PostModal";
import ProfileView from "./ProfileView";
import Sidebar from "./Sidebar";
import SideDrawer from "./SideDrawer";
import StoryModal from "./StoryModal";
import Suggestion from "./Suggestion";

function toggleInList(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

function App() {
  const [profile] = useState(INITIAL_PROFILE);
  const [stories] = useState(INITIAL_STORIES);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [suggestions] = useState(INITIAL_SUGGESTIONS);
  const [dmThreads, setDmThreads] = useState(INITIAL_MESSAGES);

  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState("home");
  const [profileTab, setProfileTab] = useState("posts");
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [activeHashtag, setActiveHashtag] = useState(null);

  const [likedPostIds, setLikedPostIds] = useState([]);
  const [savedPostIds, setSavedPostIds] = useState([]);
  const [likedCommentIds, setLikedCommentIds] = useState([]);
  const [followedUserIds, setFollowedUserIds] = useState(INITIAL_FOLLOWED_IDS);
  const [seenStoryIds, setSeenStoryIds] = useState([]);

  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [activePostModalId, setActivePostModalId] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
  };

  const visibleStories = stories.filter((s) => followedUserIds.includes(s.userId));

  const handleOpenStory = (idx) => {
    const story = visibleStories[idx];
    if (story && !seenStoryIds.includes(story.id)) {
      setSeenStoryIds((prev) => [...prev, story.id]);
    }
    setActiveStoryIndex(idx);
  };

  const handleChangeStoryIndex = (nextIdx) => {
    const story = visibleStories[nextIdx];
    if (story && !seenStoryIds.includes(story.id)) {
      setSeenStoryIds((prev) => [...prev, story.id]);
    }
    setActiveStoryIndex(nextIdx);
  };

  const handleToggleLike = (postId) => {
    setLikedPostIds((prev) => toggleInList(prev, postId));
  };

  const handleLikeFromDoubleTap = (postId) => {
    setLikedPostIds((prev) => (prev.includes(postId) ? prev : [...prev, postId]));
  };

  const handleToggleSave = (postId) => {
    setSavedPostIds((prev) => toggleInList(prev, postId));
  };

  const handleToggleCommentLike = (commentId) => {
    setLikedCommentIds((prev) => toggleInList(prev, commentId));
  };

  const handleToggleFollow = (userId) => {
    setFollowedUserIds((prev) => toggleInList(prev, userId));
  };

  const handleAddComment = (postId, text) => {
    const newComment = {
      id: `comment_${Date.now()}`,
      username: profile.username,
      userAvatar: profile.avatar,
      text,
      timestamp: new Date().toISOString(),
      likesCount: 0,
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), newComment] }
          : post
      )
    );
  };

  const handleCreatePost = ({ mediaUrl, caption }) => {
    const newPost = {
      id: `post_${Date.now()}`,
      user: {
        id: profile.id,
        username: profile.username,
        avatar: profile.avatar,
        isVerified: false,
        subtitle: "Just now",
      },
      mediaUrl,
      caption,
      likesCount: 0,
      timestamp: new Date().toISOString(),
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setActiveTab("home");
    showToast("Your post has been shared.");
  };

  const handleSendMessage = (threadId, text) => {
    setDmThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: text,
              time: "now",
              unread: false,
              messages: [
                ...t.messages,
                { id: `m_${Date.now()}`, fromMe: true, text },
              ],
            }
          : t
      )
    );
  };

  const handleHashtagClick = (tag) => {
    if (tag.startsWith("#")) {
      setActiveHashtag(tag.toLowerCase());
      setActiveTab("home");
    }
  };

  const filteredPosts = activeHashtag
    ? posts.filter((p) => p.caption?.toLowerCase().includes(activeHashtag))
    : posts;

  const activeModalPost = posts.find((p) => p.id === activePostModalId) || null;
  const isCompact = Boolean(activeDrawer);

  return (
    <div className={`appShell ${isCompact ? "appShell--compact" : ""}`}>
      <Sidebar
        activeTab={activeTab}
        activeDrawer={activeDrawer}
        isCompact={isCompact}
        profile={profile}
        theme={theme}
        onNavigate={(tab) => {
          setActiveDrawer(null);
          setActiveTab(tab);
        }}
        onToggleDrawer={(drawer) =>
          setActiveDrawer((prev) => (prev === drawer ? null : drawer))
        }
        onOpenCreate={() => {
          setActiveDrawer(null);
          setCreateOpen(true);
        }}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
        onSelectSaved={() => {
          setActiveDrawer(null);
          setProfileTab("saved");
          setActiveTab("profile");
        }}
      />

      <SideDrawer
        mode={activeDrawer}
        posts={posts}
        suggestions={suggestions}
        followedUserIds={followedUserIds}
        onToggleFollow={handleToggleFollow}
        onOpenPostModal={(postId) => setActivePostModalId(postId)}
        onClose={() => setActiveDrawer(null)}
      />

      <main className="mainContent">
        {activeTab === "home" && (
          <div className="homeLayout">
            <Feed
              stories={visibleStories}
              seenStoryIds={seenStoryIds}
              onOpenStory={handleOpenStory}
              posts={filteredPosts}
              activeHashtag={activeHashtag}
              onClearHashtag={() => setActiveHashtag(null)}
              likedPostIds={likedPostIds}
              savedPostIds={savedPostIds}
              likedCommentIds={likedCommentIds}
              onToggleLike={handleToggleLike}
              onLikeFromDoubleTap={handleLikeFromDoubleTap}
              onToggleSave={handleToggleSave}
              onAddComment={handleAddComment}
              onToggleCommentLike={handleToggleCommentLike}
              onOpenPostModal={(postId) => setActivePostModalId(postId)}
              onHashtagClick={handleHashtagClick}
              onShowToast={showToast}
            />

            <div className="suggestionColumn">
              <Suggestion
                profile={profile}
                suggestions={suggestions}
                followedUserIds={followedUserIds}
                onToggleFollow={handleToggleFollow}
                onOpenProfile={() => setActiveTab("profile")}
                onShowToast={showToast}
              />
            </div>
          </div>
        )}

        {activeTab === "explore" && (
          <ExploreView
            posts={posts}
            likedPostIds={likedPostIds}
            onOpenPostModal={(postId) => setActivePostModalId(postId)}
          />
        )}

        {activeTab === "profile" && (
          <ProfileView
            profile={profile}
            posts={posts}
            savedPostIds={savedPostIds}
            likedPostIds={likedPostIds}
            profileTab={profileTab}
            onChangeProfileTab={setProfileTab}
            onOpenPostModal={(postId) => setActivePostModalId(postId)}
            onShowToast={showToast}
          />
        )}

        {activeTab === "messages" && (
          <MessagesView
            profile={profile}
            threads={dmThreads}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === "reels" && (
          <div className="pageContainer">
            <div className="emptyState">
              <i className="bi bi-play-btn" />
              <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                Reels
              </p>
              <p>Short vertical videos from accounts you follow will appear here.</p>
              <button
                type="button"
                className="btnPrimary"
                onClick={() => setActiveTab("home")}
              >
                Back to Feed
              </button>
            </div>
          </div>
        )}
      </main>

      {activeTab !== "messages" && (
        <button
          type="button"
          className="messagesPill"
          onClick={() => setActiveTab("messages")}
          aria-label="Open Messages"
        >
          <span className="messagesPill__iconWrap">
            <i className="bi bi-send" />
            <span className="messagesPill__badge">4</span>
          </span>
          <span className="messagesPill__label">Messages</span>
          <span className="messagesPill__avatars">
            {dmThreads.slice(0, 3).map((thread) => (
              <img
                key={thread.id}
                src={thread.avatar}
                alt={thread.username}
                className="messagesPill__avatar"
              />
            ))}
          </span>
        </button>
      )}

      {activeStoryIndex !== null && (
        <StoryModal
          stories={visibleStories}
          activeIndex={activeStoryIndex}
          onChangeIndex={handleChangeStoryIndex}
          onClose={() => setActiveStoryIndex(null)}
        />
      )}

      {activeModalPost && (
        <PostModal
          post={activeModalPost}
          isLiked={likedPostIds.includes(activeModalPost.id)}
          isSaved={savedPostIds.includes(activeModalPost.id)}
          likedCommentIds={likedCommentIds}
          onToggleLike={handleToggleLike}
          onToggleSave={handleToggleSave}
          onAddComment={handleAddComment}
          onToggleCommentLike={handleToggleCommentLike}
          onHashtagClick={handleHashtagClick}
          onClose={() => setActivePostModalId(null)}
        />
      )}

      {createOpen && (
        <CreatePostModal
          onCreatePost={handleCreatePost}
          onClose={() => setCreateOpen(false)}
        />
      )}

      {toast && <div className="toastBanner">{toast}</div>}
    </div>
  );
}

export default App;
