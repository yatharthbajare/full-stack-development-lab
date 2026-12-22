export default function ChatHeader({ title, status }) {
  return (
    <div className="chat-header">
      <div className="avatar">S</div>
      <div>
        <h1>{title}</h1>
        <span className="status"><i className="dot"></i>{status}</span>
      </div>
    </div>
  );
}
