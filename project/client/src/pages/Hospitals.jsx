const placeholderHospitals = [
  { name: 'General Hospital, Lagos', area: 'Lagos Island' },
  { name: 'St. Mary Medical Center', area: 'Ikeja' },
  { name: 'Hopewell Clinic', area: 'Surulere' },
];

export default function Hospitals() {
  return (
    <div className="section" style={{ maxWidth: 900, margin: '0 auto' }}>
      <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
        Hospitals
      </h1>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {placeholderHospitals.map((h) => (
          <div key={h.name} className="card">
            <h3 style={{ marginBottom: '0.25rem' }}>{h.name}</h3>
            <p className="text-muted">{h.area}</p>
          </div>
        ))}
      </div>
      <p className="text-muted" style={{ marginTop: '1.5rem', fontSize: '0.85rem' }}>
        Placeholder data — replace with a live hospitals directory.
      </p>
    </div>
  );
}
