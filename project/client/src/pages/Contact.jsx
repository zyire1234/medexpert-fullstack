import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="section" style={{ maxWidth: 600, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
        Contact Us
      </h1>

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input className="input" type="text" placeholder="Your name" required />
        <input className="input" type="email" placeholder="Your email" required />
        <textarea className="input" rows={4} placeholder="Your message" required />
        <button type="submit" className="btn btn-primary">Send Message</button>
      </form>

      {sent && (
        <div className="alert alert-success" style={{ marginTop: '1rem' }}>
          This is a placeholder form — wire it up to a real contact endpoint to send messages.
        </div>
      )}
    </div>
  );
}
