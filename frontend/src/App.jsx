import { useEffect, useState } from "react";
import ChatBox from "./components/ChatBox";
import ChatInput from "./components/ChatInput";
import Navbar from "./components/Navbar";
import { sendMessageToBot } from "./services/api";

const initialMessage = {
  message: "Hello! 👋 How can I help you today?",
  sender: "bot",
};

function App() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([initialMessage]);

  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem("chatHistory");

    return savedHistory ? JSON.parse(savedHistory) : [];
  });

  const [currentChatId, setCurrentChatId] = useState(null);

  // 🌙 Dark / Light mode
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");

    return savedTheme === "true";
  });

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(history));
  }, [history]);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userText = message.trim();

    const userMessage = {
      message: userText,
      sender: "user",
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setMessage("");

    let chatId = currentChatId;

    // Create new chat
    if (!chatId) {
      chatId = Date.now();

      setCurrentChatId(chatId);

      const newChat = {
        id: chatId,
        title:
          userText.length > 30
            ? userText.substring(0, 30) + "..."
            : userText,
        messages: updatedMessages,
      };

      setHistory((prev) => [newChat, ...prev]);
    } else {
      // Update existing chat
      setHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: updatedMessages,
              }
            : chat
        )
      );
    }

    try {
      const response = await sendMessageToBot(userText);

      const botMessage = {
        message: response,
        sender: "bot",
      };

      const finalMessages = [...updatedMessages, botMessage];

      setMessages(finalMessages);

      // Update current chat with bot response
      setHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: finalMessages,
              }
            : chat
        )
      );
    } catch (error) {
      console.error("Chat error:", error);

      const errorMessage = {
        message: "Unable to get a response.",
        sender: "bot",
      };

      const finalMessages = [...updatedMessages, errorMessage];

      setMessages(finalMessages);

      setHistory((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: finalMessages,
              }
            : chat
        )
      );
    }
  };

  // 🆕 New Chat
  const handleNewChat = () => {
    setMessages([initialMessage]);
    setMessage("");
    setCurrentChatId(null);
  };

  // 🕘 Open History
  const handleSelectChat = (id) => {
    const selectedChat = history.find(
      (chat) => chat.id === id
    );

    if (!selectedChat) return;

    setCurrentChatId(selectedChat.id);
    setMessages([...selectedChat.messages]);
    setMessage("");
  };

  // 🗑️ Delete History
  const handleDeleteChat = (id) => {
    setHistory((prev) =>
      prev.filter((chat) => chat.id !== id)
    );

    if (currentChatId === id) {
      setCurrentChatId(null);
      setMessages([initialMessage]);
      setMessage("");
    }
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="chat-container">

        <Navbar
          onNewChat={handleNewChat}
          history={history}
          onSelectChat={handleSelectChat}
          onDeleteChat={handleDeleteChat}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <main className="chat-main">

          <ChatBox messages={messages} />

          <ChatInput
            message={message}
            setMessage={setMessage}
            sendMessage={sendMessage}
          />

        </main>

      </div>
    </div>
  );
}

export default App;