import { useState } from "react";

function MessagesView({ profile, threads, onSendMessage }) {
  const [selectedId, setSelectedId] = useState(threads[0]?.id || null);
  const [draft, setDraft] = useState("");

  const activeThread = threads.find((t) => t.id === selectedId) || threads[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeThread) return;
    onSendMessage(activeThread.id, text);
    setDraft("");
  };

  return (
    <div className="dmShell">
      <div className="dmSidebar">
        <div className="dmSidebar__header">
          <span>{profile?.username || "wheelzie_"}</span>
          <i className="bi bi-pencil-square" style={{ fontSize: "18px" }} />
        </div>

        <div className="dmThreadList">
          {threads.map((thread) => (
            <button
              key={thread.id}
              type="button"
              className={`dmThreadBtn ${
                activeThread?.id === thread.id ? "dmThreadBtn--active" : ""
              }`}
              onClick={() => setSelectedId(thread.id)}
            >
              <img
                src={thread.avatar}
                alt={thread.username}
                className="dmThreadBtn__avatar"
              />
              <div className="drawerRow__text" style={{ flex: 1 }}>
                <span className="drawerRow__name">{thread.username}</span>
                <span className="drawerRow__sub">
                  {thread.lastMessage} · {thread.time}
                </span>
              </div>
              {thread.unread && (
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent-blue)",
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {activeThread && (
        <div className="dmChat">
          <div className="dmChat__header">
            <img
              src={activeThread.avatar}
              alt={activeThread.username}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <span>{activeThread.username}</span>
          </div>

          <div className="dmChat__messages">
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`dmBubble ${msg.fromMe ? "dmBubble--me" : "dmBubble--them"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form className="dmChat__composer" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Message..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            {draft.trim() && (
              <button type="submit" className="textActionBlue" style={{ fontSize: "14px" }}>
                Send
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

export default MessagesView;
