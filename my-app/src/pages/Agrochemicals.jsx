import "./Agrochemicals.css";
import { useState } from "react";
import { useTranslation } from "react-i18next";

/* =========================
   IMAGE IMPORTS (STATIC)
========================= */
import ureaImg from "../assets/urea.jpg";
import dapImg from "../assets/DAP.jpg";
import potashImg from "../assets/potash.jpg";
import insecticideImg from "../assets/insecticide.jpg";
import fungicideImg from "../assets/fungicide.jpg";
import micronutrientImg from "../assets/micronutrient.jpg";

/* =========================
   MASTER DATA (LANG-AGNOSTIC)
========================= */
const PRODUCTS = [
  {
    id: 1,
    key: "urea",
    sectionKey: "fertilizers",
    img: ureaImg,
    badge: "🌱 Nitrogen Booster",
  },
  {
    id: 2,
    key: "dap",
    sectionKey: "fertilizers",
    img: dapImg,
    badge: "🌾 Root Strength",
  },
  {
    id: 3,
    key: "potash",
    sectionKey: "fertilizers",
    img: potashImg,
    badge: "🛡️ Disease Shield",
  },
  {
    id: 4,
    key: "insecticide",
    sectionKey: "pesticides",
    img: insecticideImg,
    badge: "🐛 Pest Control",
  },
  {
    id: 5,
    key: "fungicide",
    sectionKey: "pesticides",
    img: fungicideImg,
    badge: "🍄 Fungus Guard",
  },
  {
    id: 6,
    key: "micronutrient",
    sectionKey: "nutrients",
    img: micronutrientImg,
    badge: "💪 Crop Health",
  },
];

/* =========================
   TRANSLATIONS
========================= */
const TEXT = {
  en: {
    title: "🧪 Agrochemicals (Aushadhi)",
    subtitle: "Scientific crop protection & nutrition",
    search: "Search medicine...",
    view: "View Details",
    close: "Close",
    sections: {
      fertilizers: "Fertilizers",
      pesticides: "Pesticides",
      nutrients: "Nutrients",
    },
    products: {
      urea: {
        name: "Urea",
        short: "High nitrogen fertilizer",
        crops: "Wheat, Rice, Maize",
        dosage: "45–50 kg / acre",
        application: "Broadcasting",
        benefits: "Fast vegetative growth",
      },
      dap: {
        name: "DAP",
        short: "Nitrogen + Phosphorus",
        crops: "Pulses, Cereals",
        dosage: "40–50 kg / acre",
        application: "Basal application",
        benefits: "Strong roots",
      },
      potash: {
        name: "Potash",
        short: "Improves resistance",
        crops: "Cotton, Vegetables",
        dosage: "20–25 kg / acre",
        application: "Soil application",
        benefits: "Better quality & color",
      },
      insecticide: {
        name: "Insecticide",
        short: "Controls insects",
        crops: "Cotton, Pulses",
        dosage: "2–3 ml / liter",
        application: "Spray",
        benefits: "Kills pests",
      },
      fungicide: {
        name: "Fungicide",
        short: "Controls fungus",
        crops: "Rice, Wheat",
        dosage: "1.5–2 g / liter",
        application: "Spray",
        benefits: "Stops fungal disease",
      },
      micronutrient: {
        name: "Micronutrient Mix",
        short: "Improves yield",
        crops: "All crops",
        dosage: "5–10 g / liter",
        application: "Spray",
        benefits: "Prevents deficiency",
      },
    },
  },

  hi: {
    title: "🧪 कृषि रसायन",
    subtitle: "वैज्ञानिक फसल सुरक्षा व पोषण",
    search: "दवा खोजें...",
    view: "विवरण",
    close: "बंद करें",
    sections: {
      fertilizers: "उर्वरक",
      pesticides: "कीटनाशक",
      nutrients: "पोषक तत्व",
    },
    products: {
      urea: {
        name: "यूरिया",
        short: "उच्च नाइट्रोजन उर्वरक",
        crops: "गेहूं, धान, मक्का",
        dosage: "45–50 किलो / एकड़",
        application: "मिट्टी में डालें",
        benefits: "तेज़ हरी बढ़वार",
      },
      dap: {
        name: "डीएपी",
        short: "नाइट्रोजन + फॉस्फोरस",
        crops: "दलहन, अनाज",
        dosage: "40–50 किलो / एकड़",
        application: "बेसल",
        benefits: "मजबूत जड़ें",
      },
      potash: {
        name: "पोटाश",
        short: "फसल प्रतिरोध बढ़ाता है",
        crops: "फल, सब्जियां",
        dosage: "20–25 किलो / एकड़",
        application: "मिट्टी में मिलाएं",
        benefits: "बेहतर गुणवत्ता",
      },
      insecticide: {
        name: "कीटनाशक",
        short: "कीट नियंत्रण",
        crops: "कपास, सब्जियां",
        dosage: "2–3 मिली / लीटर",
        application: "फोलियर स्प्रे",
        benefits: "कीट नाश",
      },
      fungicide: {
        name: "फफूंदनाशक",
        short: "फफूंद रोग नियंत्रण",
        crops: "धान, गेहूं",
        dosage: "1.5–2 ग्राम / लीटर",
        application: "स्प्रे",
        benefits: "रोग रोकथाम",
      },
      micronutrient: {
        name: "माइक्रोन्यूट्रिएंट मिक्स",
        short: "उपज बढ़ाता है",
        crops: "सभी फसलें",
        dosage: "5–10 ग्राम / लीटर",
        application: "स्प्रे",
        benefits: "कमी दूर करता है",
      },
    },
  },

  mr: {
    title: "🧪 शेती रसायने",
    subtitle: "वैज्ञानिक पीक संरक्षण",
    search: "औषध शोधा...",
    view: "तपशील",
    close: "बंद करा",
    sections: {
      fertilizers: "खते",
      pesticides: "कीटकनाशक",
      nutrients: "पोषक घटक",
    },
    products: {
      urea: {
        name: "युरिया",
        short: "उच्च नायट्रोजन खत",
        crops: "गहू, भात, मका",
        dosage: "45–50 किलो / एकर",
        application: "मातीमध्ये",
        benefits: "वेगवान वाढ",
      },
      dap: {
        name: "डीएपी",
        short: "नायट्रोजन + फॉस्फरस",
        crops: "डाळी, धान्य",
        dosage: "40–50 किलो / एकर",
        application: "बेसल",
        benefits: "मजबूत मुळे",
      },
      potash: {
        name: "पोटाश",
        short: "प्रतिरोध वाढवते",
        crops: "फळे, भाजीपाला",
        dosage: "20–25 किलो / एकर",
        application: "मातीमध्ये",
        benefits: "गुणवत्ता सुधार",
      },
      insecticide: {
        name: "कीटकनाशक",
        short: "कीटक नियंत्रण",
        crops: "कापूस",
        dosage: "2–3 मिली / लिटर",
        application: "फवारणी",
        benefits: "कीटक नाश",
      },
      fungicide: {
        name: "फंजिसाइड",
        short: "बुरशी नियंत्रण",
        crops: "भात, गहू",
        dosage: "1.5–2 ग्रॅम / लिटर",
        application: "फवारणी",
        benefits: "रोग रोखतो",
      },
      micronutrient: {
        name: "मायक्रोन्यूट्रिएंट मिक्स",
        short: "उपज वाढवते",
        crops: "सर्व पिके",
        dosage: "5–10 ग्रॅम / लिटर",
        application: "फवारणी",
        benefits: "कमतरता टाळतो",
      },
    },
  },
};

/* =========================
   COMPONENT
========================= */
export default function Agrochemicals() {
  const { i18n } = useTranslation();
  const lang = TEXT[i18n.language] ? i18n.language : "en";

  const [search, setSearch] = useState("");
  const [active, setActive] = useState(null);

  const t = TEXT[lang];

  return (
    <div className="agro-page">
      <h1>{t.title}</h1>
      <p className="agro-subtitle">{t.subtitle}</p>

      <input
        className="agro-search"
        placeholder={t.search}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {Object.keys(t.sections).map((sectionKey) => (
        <div key={sectionKey}>
          <h2 className="section-title">{t.sections[sectionKey]}</h2>

          <div className="agro-grid">
            {PRODUCTS.filter((p) => p.sectionKey === sectionKey)
              .filter((p) =>
                t.products[p.key].name
                  .toLowerCase()
                  .includes(search.toLowerCase()),
              )
              .map((p) => {
                const text = t.products[p.key];
                return (
                  <div className="agro-card" key={p.id}>
                    <img src={p.img} alt={text.name} loading="lazy" />
                    <span className="badge">{p.badge}</span>
                    <h3>{text.name}</h3>
                    <p>{text.short}</p>
                    <button onClick={() => setActive({ ...p, text })}>
                      {t.view}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      ))}

      {active && (
        <div className="modal-overlay" onClick={() => setActive(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={active.img} alt={active.text.name} />
            <h2>{active.text.name}</h2>

            <ul>
              <li>🌾 {active.text.crops}</li>
              <li>⚖️ {active.text.dosage}</li>
              <li>🚜 {active.text.application}</li>
              <li>✅ {active.text.benefits}</li>
            </ul>

            <button className="close-btn" onClick={() => setActive(null)}>
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
