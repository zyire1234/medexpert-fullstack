import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="section" style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
      <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        Welcome to <span className="text-primary">MedExpert</span>
      </h1>
      <p className="text-muted" style={{ fontSize: '1.05rem', marginBottom: '2rem' }}>
        Your medical expert system — check symptoms, find specialists and hospitals,
        and chat with our assistant.
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/symptoms" className="btn btn-primary">Check Symptoms</Link>
        <Link to="/chat" className="btn btn-ghost">Talk to the Assistant</Link>
      </div>
    </div>
  );
}
