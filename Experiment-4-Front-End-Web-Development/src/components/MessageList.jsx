export default function MessageList({ messages }) {
  return (
    <div className="message-list">
      {messages.length === 0 && (
        <p className="empty">No messages yet. Say hello!</p>
      )}
      {messages.map((m, index) => (
        <div key={index} className={m.sender === "You" ? "msg me" : "msg support"}>
          <b>{m.sender}</b>
          <p>{m.text}</p>
        </div>
      ))}
    </div>
  );
}
