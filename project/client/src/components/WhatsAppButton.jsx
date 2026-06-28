export default function WhatsAppButton() {
  const phoneNumber = '0000000000'; // TODO: replace with the real WhatsApp number
  const message = encodeURIComponent('Hi, I have a question about MedExpert.');

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        width: 52,
        height: 52,
        borderRadius: '50%',
        background: '#25D366',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
        zIndex: 50,
        textDecoration: 'none',
      }}
    >
      💬
    </a>
  );
}
