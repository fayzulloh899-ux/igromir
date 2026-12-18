export default function ContactsPage({ t }) {
  return (
    <main className="contacts-page">
      <h1>{t.contacts.title}</h1>
      <p>{t.contacts.subtitle}</p>
      <div className="contacts-card">
        <p>
          <strong>📧 {t.contacts.email}:</strong> hello@oyinlar.uz
        </p>
        <p>
          <strong>📱 {t.contacts.phone}:</strong> +998 90 123 45 67
        </p>
        <p>
          <strong>📍 {t.contacts.address}:</strong> {t.contacts.addressValue}
        </p>
      </div>
    </main>
  );
}
