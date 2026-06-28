import { useState } from 'react';

export default function SymptomChecker() {
  const [symptom, setSymptom] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section" style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
        Symptom Checker
      </h1>
      <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
        Describe what you're experiencing. This page is a placeholder pending the full
        symptom-checking feature.
      </p>

      <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <textarea
          className="input"
          rows={4}
          placeholder="e.g. headache, fever, sore throat..."
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" disabled={!symptom.trim()}>
          Submit
        </button>
      </form>

      {submitted && (
        <div className="alert alert-info" style={{ marginTop: '1rem' }}>
          Thanks — this is a placeholder response. Connect this form to a real
          symptom-checking endpoint to make it functional.
        </div>
      )}
    </div>
  );
}
