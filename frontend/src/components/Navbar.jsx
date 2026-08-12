function Navbar({
  onNewChat,
  history,
  onSelectChat,
  onDeleteChat,
  darkMode,
  setDarkMode,
}) {
  return (
    <>
      {/* Top Header */}
      <header className="navbar">
        <div className="logo">
          <span>🤖</span>
          <h2>ChatBot</h2>
        </div>

        {/* 🌙 Theme Toggle */}
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* History Sidebar */}
      <aside className="history-sidebar">

        {/* New Chat */}
        <button
          className="new-chat-btn"
          onClick={onNewChat}
        >
          💬 New Chat
        </button>

        <h3>🕘 History</h3>

        <div className="history-list">

          {history.length === 0 ? (
            <p className="no-history">
              No previous chats
            </p>
          ) : (
            history.map((chat) => (
              <div
                className="history-item"
                key={chat.id}
              >
                <button
                  className="history-title"
                  onClick={() => onSelectChat(chat.id)}
                >
                  {chat.title}
                </button>

                <button
                  className="delete-history"
                  onClick={() => onDeleteChat(chat.id)}
                >
                  🗑️
                </button>
              </div>
            ))
          )}

        </div>
      </aside>
    </>
  );
}

export default Navbar;