import "./Footer.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-section footer-brand">
          <h3 className="footer-logo">🌾 Farmer Guidance</h3>
          <p className="footer-desc">{t("footer_desc")}</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>{t("footer_links")}</h4>
          <ul>
            <li>
              <Link to="/home">{t("home")}</Link>
            </li>
            <li>
              <Link to="/about">{t("about")}</Link>
            </li>
            <li>
              <Link to="/weather">{t("weather")}</Link>
            </li>
            <li>
              <Link to="/market-prices">{t("market")}</Link>
            </li>
            <li>
              <Link to="/schemes">{t("schemes")}</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>{t("footer_contact")}</h4>
          <p>
            <strong>{t("footer_email")}:</strong> support@farmerguidance.com
          </p>
          <p>
            <strong>{t("footer_phone")}:</strong> +91 98765 43210
          </p>
          <p>
            <strong>{t("footer_address")}:</strong> Pune, Maharashtra, India
          </p>
          <p>
            <strong>{t("footer_hours")}:</strong> Mon - Sat (9 AM - 6 PM)
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-marquee">
          © {new Date().getFullYear()} Farmer Guidance. {t("footer_rights")}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
