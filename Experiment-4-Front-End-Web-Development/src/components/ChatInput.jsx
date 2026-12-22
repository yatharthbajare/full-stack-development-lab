export default function ChatInput({ text, setText, onSend, error }) {
  return (
    <form className="chat-input" onSubmit={onSend}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message"
      />
      <button type="submit">Send</button>
      {error && <small className="error">{error}</small>}
    </form>
  );
}
