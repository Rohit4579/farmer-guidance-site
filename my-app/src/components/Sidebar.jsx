import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SIDEBAR_TEXT = {
  en: {
    cropSeasons: "🌾 Crop Seasons",
    kharif: "Kharif Season",
    rabi: "Rabi Season",
    weather: "🌦️ Weather",
    weatherUpdates: "Weather Updates",
    market: "💰 Market",
    marketPrices: "Market Prices",
    government: "🏛 Government",
    schemes: "Government Schemes",
    agro: "🧪 Agrochemicals",
    agroItems: "Fertilizers & Pesticides",
  },
  hi: {
    cropSeasons: "🌾 फसल ऋतु",
    kharif: "खरीफ फसल",
    rabi: "रबी फसल",
    weather: "🌦️ मौसम",
    weatherUpdates: "मौसम अपडेट",
    market: "💰 बाजार",
    marketPrices: "बाजार मूल्य",
    government: "🏛 सरकार",
    schemes: "सरकारी योजनाएं",
    agro: "🧪 कृषि रसायन",
    agroItems: "उर्वरक और कीटनाशक",
  },
  mr: {
    cropSeasons: "🌾 पीक हंगाम",
    kharif: "खरीप हंगाम",
    rabi: "रब्बी हंगाम",
    weather: "🌦️ हवामान",
    weatherUpdates: "हवामान माहिती",
    market: "💰 बाजार",
    marketPrices: "बाजार भाव",
    government: "🏛 सरकार",
    schemes: "शासकीय योजना",
    agro: "🧪 कृषी रसायने",
    agroItems: "खते व कीटकनाशके",
  },
};

function Sidebar({ isOpen, onClose }) {
  const { i18n } = useTranslation();
  const lang = SIDEBAR_TEXT[i18n.language] ? i18n.language : "en";
  const t = SIDEBAR_TEXT[lang];

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-close" onClick={onClose}>
          ✕
        </div>

        <ul>
          <li className="sidebar-title">{t.cropSeasons}</li>

          <li>
            <NavLink
              to="/kharif"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.kharif}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/rabi"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.rabi}
            </NavLink>
          </li>

          <li className="sidebar-title">{t.weather}</li>

          <li>
            <NavLink
              to="/weather"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.weatherUpdates}
            </NavLink>
          </li>

          <li className="sidebar-title">{t.market}</li>

          <li>
            <NavLink
              to="/market-prices"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.marketPrices}
            </NavLink>
          </li>

          <li className="sidebar-title">{t.government}</li>

          <li>
            <NavLink
              to="/schemes"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.schemes}
            </NavLink>
          </li>

          <li className="sidebar-title">{t.agro}</li>

          <li>
            <NavLink
              to="/agrochemicals"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={onClose}
            >
              {t.agroItems}
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
