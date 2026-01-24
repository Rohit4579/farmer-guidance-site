import { useEffect, useState } from "react";
import "./About.css";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`about-container ${scrolled ? "scrolled" : ""}`}>
      {/* ================= HEADER ================= */}
      <section className="about-header">
        <div className="about-header-bg">
          <img src="/images/about-bg.jpg" alt="About background" />
        </div>

        <div className="about-header-content">
          <h1>{t("about_title")}</h1>
          <p>{t("about_desc")}</p>
        </div>
      </section>

      {/* ================= IMAGE SLIDER ================= */}
      <section className="about-slider">
        <div className="slider-track">
          {[
            ["about1.jpg", "Innovation & Technology"],
            ["about2.jpg", "Dedicated Teamwork"],
            ["about3.jpg", "A farmer’s grind with a bull’s power"],
            ["about4.jpg", "Harvesting strength, season by season"],
          ].map(([img, text], i) => (
            <div className="slide" key={i}>
              <img src={`/images/${img}`} alt={text} />
              <span>{text}</span>
            </div>
          ))}

          {/* Duplicates */}
          {[
            ["about1.jpg", "Innovation & Technology"],
            ["about2.jpg", "Endless rows, endless promise"],
            ["about3.jpg", "A farmer’s grind with a bull’s power"],
            ["about4.jpg", "Harvesting strength, season by season"],
          ].map(([img, text], i) => (
            <div className="slide" key={`dup-${i}`}>
              <img src={`/images/${img}`} alt={text} />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="about-content">
        <div className="about-box">
          <h2>{t("mission_title")}</h2>
          <p>{t("mission_desc")}</p>
        </div>

        <div className="about-box">
          <h2>{t("vision_title")}</h2>
          <p>{t("vision_desc")}</p>
        </div>

        <div className="about-box">
          <h2>{t("why_title")}</h2>
          <p>{t("why_desc")}</p>
        </div>
      </section>
    </div>
  );
}

export default About;
