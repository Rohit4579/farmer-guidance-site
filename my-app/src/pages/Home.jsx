import "./Home.css";
import farmerImg from "../assets/farmer.jpg";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

import Contact from "../components/Contact";

function Home() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`home-container ${scrolled ? "scrolled" : ""}`}>
      {/* HERO */}
      <section
        className="hero-bg"
        style={{ backgroundImage: `url(${farmerImg})` }}
      >
        <div className="hero-overlay">
          <div className="hero-text">
            <h1>{t("home_title")}</h1>
            <p>{t("home_subtitle")}</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <h2>{t("home_services")}</h2>

        <div className="service-cards">
          <div className="card">
            <h3>🌾 {t("home_crop")}</h3>
            <p>{t("home_crop_desc")}</p>
          </div>

          <div className="card">
            <h3>☁ {t("home_weather")}</h3>
            <p>{t("home_weather_desc")}</p>
          </div>

          <div className="card">
            <h3>🏛 {t("home_schemes")}</h3>
            <p>{t("home_schemes_desc")}</p>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}

export default Home;
