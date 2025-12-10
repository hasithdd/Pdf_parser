import { FormEvent, useState } from "react";
import { ChatMessage } from "../types";

type Props = {
  messages: ChatMessage[];
  onSend: (text: string) => Promise<void>;
  disabled?: boolean;
  loading?: boolean;
};

const ChatPanel = ({ messages, onSend, disabled, loading }: Props) => {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setError(null);
    try {
      await onSend(text.trim());
      setText("");
    } catch (err) {
      setError((err as Error).message || "Chat failed");
    }
  };

  return (
    <div className="card chat-card">
      <div className="card-header">
        <p className="eyebrow">Q&A</p>
        <h3>Ask about this paper</h3>
        <p className="muted small">Questions ground to your uploaded PDF.</p>
      </div>
      <div className="chat-window">
        {messages.length === 0 && <p className="muted">No questions yet. Ask something!</p>}
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-row ${msg.role}`}>
            <div className="chat-meta">{msg.role === "assistant" ? "Assistant" : "You"}</div>
            <div className="chat-bubble">{msg.content}</div>
          </div>
        ))}
        {loading && <p className="muted">Thinking...</p>}
      </div>
      <form className="chat-input" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ask a question about the paper"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
        />
        <button type="submit" className="primary" disabled={disabled || loading}>
          Send
        </button>
      </form>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
};

export default ChatPanel;
