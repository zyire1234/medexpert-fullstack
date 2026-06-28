import { useState, useRef, useEffect } from 'react';
import { apiPost } from '../lib/api';

export default function Chat() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hello! I'm the MedExpert assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { from: 'user', text }]);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const data = await apiPost('/api/chat/send', { message: text });
      setMessages((prev) => [...prev, { from: 'bot', text: data.reply }]);
    } catch (err) {
      setError(err.message || 'Could not reach the chat service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section" style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        Chat
      </h1>

      <div
        className="card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '60vh',
          padding: 0,
          overflow: 'hidden',
        }}
      >
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                background: m.from === 'user' ? 'var(--color-primary)' : 'var(--color-surface-alt)',
                color: m.from === 'user' ? '#0f0d17' : 'var(--color-text)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 0.9rem',
                maxWidth: '80%',
                fontSize: '0.92rem',
              }}
            >
              {m.text}
            </div>
          ))}
          {loading && (
            <div
              style={{
                alignSelf: 'flex-start',
                color: 'var(--color-text-muted)',
                fontSize: '0.85rem',
                padding: '0.3rem 0.9rem',
              }}
            >
              Typing…
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <div className="alert alert-error" style={{ margin: '0 1rem 0.75rem' }}>
            {error}
          </div>
        )}

        <form
          onSubmit={handleSend}
          style={{
            display: 'flex',
            gap: '0.5rem',
            padding: '0.75rem',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <input
            className="input"
            type="text"
            placeholder="Type a message…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
