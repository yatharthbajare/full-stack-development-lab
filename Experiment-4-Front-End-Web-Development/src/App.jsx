import { useState } from "react";
import ChatHeader from "./components/ChatHeader";
import MessageList from "./components/MessageList";
import ChatInput from "./components/ChatInput";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function sendMessage(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Please type a message before sending.");
      return;
    }
    setError("");
    setMessages((prev) => [
      ...prev,
      { sender: "You", text },
      { sender: "Support", text: "How can I help you?" },
    ]);
    setText("");
  }

  return (
    <div className="chat-box">
      <ChatHeader title="Customer Support Chat" status="Support agent online" />
      <MessageList messages={messages} />
      <ChatInput text={text} setText={setText} onSend={sendMessage} error={error} />
    </div>
  );
}
