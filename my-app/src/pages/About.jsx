import "./About.css";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();

  return (
    <div className="about-container">
      <section className="about-header">
        <h1>{t("about_title")}</h1>
        <p>{t("about_desc")}</p>
      </section>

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
