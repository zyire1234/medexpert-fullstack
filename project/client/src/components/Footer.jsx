export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        padding: '2rem 1.5rem',
        marginTop: '3rem',
        textAlign: 'center',
      }}
    >
      <p className="text-muted" style={{ fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} MedExpert Medical Expert System. For informational purposes only — not a substitute for professional medical advice.
      </p>
    </footer>
  );
}
