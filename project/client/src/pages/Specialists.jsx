const placeholderSpecialists = [
  { name: 'Dr. A. Bello', field: 'General Physician' },
  { name: 'Dr. C. Okafor', field: 'Cardiologist' },
  { name: 'Dr. F. Adeyemi', field: 'Dermatologist' },
];

export default function Specialists() {
  return (
    <div className="section" style={{ maxWidth: 900, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
        Specialists
      </h1>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {placeholderSpecialists.map((s) => (
          <div key={s.name} className="card">
            <h3 style={{ marginBottom: '0.25rem' }}>{s.name}</h3>
            <p className="text-muted">{s.field}</p>
          </div>
        ))}
      </div>
      <p className="text-muted" style={{ marginTop: '1.5rem', fontSize: '0.85rem' }}>
        Placeholder data — replace with a live specialists directory.
      </p>
    </div>
  );
}
