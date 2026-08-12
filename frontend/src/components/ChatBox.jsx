import ChatMessage from "./ChatMessage";

function ChatBox({ messages }) {
  return (
    <div className="chat-box">
      {messages.map((msg, index) => (
        <ChatMessage
          key={index}
          message={msg.message}
          sender={msg.sender}
        />
      ))}
    </div>
  );
}

export default ChatBox;