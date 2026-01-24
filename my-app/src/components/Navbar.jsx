import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect, useState } from "react";

/* ===============================
   INLINE NAVBAR TRANSLATIONS
================================ */
const NAV_TEXT = {
  en: {
    title: "Farmer Guide",
    home: "Home",
    about: "About",
    main: "Main",
    logout: "Logout",
  },
  hi: {
    title: "किसान मार्गदर्शक",
    home: "होम",
    about: "जानकारी",
    main: "मुख्य",
    logout: "लॉगआउट",
  },
  mr: {
    title: "शेतकरी मार्गदर्शक",
    home: "मुख्यपृष्ठ",
    about: "माहिती",
    main: "मुख्य",
    logout: "लॉगआउट",
  },
};

function Navbar({ onToggleSidebar }) {
  const { i18n } = useTranslation();
  const lang = NAV_TEXT[i18n.language] ? i18n.language : "en";
  const t = NAV_TEXT[lang];

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        {/* Hamburger (Mobile only) */}
        <button
          className="hamburger"
          onClick={onToggleSidebar}
          aria-label="Open sidebar"
        >
          <span />
        </button>

        {/* Logo → Main page */}
        <div
          className="navbar-logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <img src="/logo.png" alt="Farmer Guide Logo" className="logo-img" />
          <h1>{t.title}</h1>
        </div>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li>
            <Link to="/home">{t.home}</Link>
          </li>
          <li>
            <Link to="/about">{t.about}</Link>
          </li>

          {user && (
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                {t.logout}
              </button>
            </li>
          )}
        </ul>

        {/* Desktop Language */}
        <select
          className="lang-select"
          value={lang}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="mr">मराठी</option>
        </select>
      </nav>

      {/* Mobile Bottom Nav */}
      <div className="mobile-bottom-nav">
        <Link className="mobile-nav-btn" to="/home">
          {t.home}
        </Link>
        <Link className="mobile-nav-btn" to="/about">
          {t.about}
        </Link>

        <select
          className="mobile-lang-select"
          value={lang}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="mr">मराठी</option>
        </select>
      </div>
    </>
  );
}

export default Navbar;
