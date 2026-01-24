import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import emailjs from "emailjs-com";
import "./Contact.css";

function Contact() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      setStatus({ type: "error", message: t("contact_error_empty") });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: "error", message: t("contact_error_email") });
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const currentTime = new Date().toLocaleString();

    emailjs
      .send(
        "service_pad6lbl",
        "template_tvkkqbv",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: currentTime,
        },
        "JeI-d5riiIRo5LdXA"
      )
      .then(() => {
        setStatus({ type: "success", message: t("contact_success") });
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setStatus({ type: "error", message: t("contact_error_send") });
      });
  };

  return (
    <section className="contact">
      <h2>{t("contact_title")}</h2>
      <p>{t("contact_desc")}</p>

      {status.message && (
        <div className={`status ${status.type}`}>{status.message}</div>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          type="text"
          placeholder={t("contact_name")}
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          type="email"
          placeholder={t("contact_email")}
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder={t("contact_message")}
        />

        <button type="submit">{t("contact_submit")}</button>
      </form>
    </section>
  );
}

export default Contact;
