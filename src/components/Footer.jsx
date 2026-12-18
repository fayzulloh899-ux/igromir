import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>{t.footer.rights}</p>
        <div className="footer-contacts">
          <span>
            <Mail size={14} /> hello@igromir.uz
          </span>
          <span>
            <Phone size={14} /> +998 90 123 45 67
          </span>
          <span>
            <MapPin size={14} /> {t.footer.address}
          </span>
        </div>
      </div>
    </footer>
  );
}
