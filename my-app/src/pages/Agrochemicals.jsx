import "./Agrochemicals.css";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import fallbackImg from "../assets/urea.jpg"; // ✅ Vite-safe asset import

const content = {
  en: {
    title: "🧪 Agrochemicals (Aushadhi)",
    subtitle: "Scientific crop protection & nutrition solutions",
    searchPlaceholder: "Search Aushadhi...",
    viewDetails: "View Details",
    close: "Close",
    sections: ["Fertilizers", "Pesticides", "Nutrients"],
    data: [
      {
        id: 1,
        section: "Fertilizers",
        name: "Urea",
        img: fallbackImg,
        short: "High nitrogen fertilizer",
        crops: "Wheat, Rice, Maize, Sugarcane",
        dosage: "45–50 kg per acre",
        application: "Broadcasting or fertigation",
        benefits: "Boosts vegetative growth, improves leaf color, increases yield",
      },
      {
        id: 2,
        section: "Fertilizers",
        name: "DAP",
        img: fallbackImg,
        short: "Nitrogen + Phosphorus",
        crops: "Pulses, Oilseeds, Cereals",
        dosage: "40–50 kg per acre",
        application: "Basal application",
        benefits: "Strong root development and early crop vigor",
      },
      {
        id: 3,
        section: "Fertilizers",
        name: "Potash (MOP)",
        img: fallbackImg,
        short: "Improves crop resistance",
        crops: "Fruits, Vegetables, Cotton",
        dosage: "20–25 kg per acre",
        application: "Soil application",
        benefits: "Improves fruit size, color, disease resistance",
      },
      {
        id: 4,
        section: "Pesticides",
        name: "Insecticides",
        img: fallbackImg,
        short: "Controls insects",
        crops: "Cotton, Vegetables, Pulses",
        dosage: "2–3 ml per liter",
        application: "Foliar spray",
        benefits: "Controls aphids, borers, caterpillars",
      },
      {
        id: 5,
        section: "Pesticides",
        name: "Fungicides",
        img: fallbackImg,
        short: "Controls fungal diseases",
        crops: "Rice, Wheat, Vegetables",
        dosage: "1.5–2 g per liter",
        application: "Foliar spray",
        benefits: "Protects against blight, rust, mildew",
      },
      {
        id: 6,
        section: "Nutrients",
        name: "Micronutrient Mix",
        img: fallbackImg,
        short: "Improves yield & quality",
        crops: "All crops",
        dosage: "5–10 g per liter",
        application: "Foliar spray",
        benefits: "Prevents nutrient deficiency, improves crop health",
      }
    ]
  },

  hi: {
    title: "🧪 कृषि रसायन (औषधी)",
    subtitle: "वैज्ञानिक फसल संरक्षण और पोषण समाधान",
    searchPlaceholder: "औषधी खोजें...",
    viewDetails: "विवरण देखें",
    close: "बंद करें",
    sections: ["उर्वरक", "कीटनाशक", "पोषक तत्व"],
    data: []
  },

  mr: {
    title: "🧪 शेती रसायने (औषधी)",
    subtitle: "वैज्ञानिक पिक संरक्षण आणि पोषण उपाय",
    searchPlaceholder: "औषधी शोधा...",
    viewDetails: "तपशील पहा",
    close: "बंद करा",
    sections: ["खते", "कीटकनाशक", "पोषक घटक"],
    data: []
  }
};

function Agrochemicals() {
  const { i18n } = useTranslation();

  // ✅ Safe language fallback
  const lang = content[i18n.language] ? i18n.language : "en";

  const [search, setSearch] = useState("");
  const [activeItem, setActiveItem] = useState(null);

  const filtered = content[lang].data.filter(item =>
    `${item.name} ${item.section}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="agro-page">
      <h1>{content[lang].title}</h1>
      <p className="agro-subtitle">{content[lang].subtitle}</p>

      <input
        className="agro-search"
        placeholder={content[lang].searchPlaceholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {content[lang].sections.map(section => (
        <div key={section}>
          <h2 className="section-title">{section}</h2>

          <div className="agro-grid">
            {filtered
              .filter(item => item.section === section)
              .map(item => (
                <div key={item.id} className="agro-card">
                  <img
                    src={item.img}
                    alt={item.name}
                    onError={(e) => {
                      e.target.onerror = null; // ✅ prevents loop
                      e.target.src = fallbackImg;
                    }}
                  />
                  <h3>{item.name}</h3>
                  <p>{item.short}</p>
                  <button onClick={() => setActiveItem(item)}>
                    {content[lang].viewDetails}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}

      {activeItem && (
        <div className="modal-overlay" onClick={() => setActiveItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={activeItem.img} alt={activeItem.name} />
            <h2>{activeItem.name}</h2>

            <ul>
              <li><strong>Crops:</strong> {activeItem.crops}</li>
              <li><strong>Dosage:</strong> {activeItem.dosage}</li>
              <li><strong>Application:</strong> {activeItem.application}</li>
              <li><strong>Benefits:</strong> {activeItem.benefits}</li>
            </ul>

            <button className="close-btn" onClick={() => setActiveItem(null)}>
              {content[lang].close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Agrochemicals;
