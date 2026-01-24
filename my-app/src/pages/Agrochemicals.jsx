import "./Agrochemicals.css";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import fallbackImg from "../assets/urea.jpg";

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
        img: new URL("../assets/urea.jpg", import.meta.url).href,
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
        img: new URL("../assets/dap.jpg", import.meta.url).href,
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
        img: new URL("../assets/potash.jpg", import.meta.url).href,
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
        img: new URL("../assets/insecticide.jpg", import.meta.url).href,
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
        img: new URL("../assets/fungicide.jpg", import.meta.url).href,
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
        img: new URL("../assets/micronutrient.jpg", import.meta.url).href,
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
    data: [
      {
        id: 1,
        section: "उर्वरक",
        name: "यूरेया",
        img: new URL("../assets/urea.jpg", import.meta.url).href,
        short: "उच्च नाइट्रोजन उर्वरक",
        crops: "गेहूं, धान, मक्का, गन्ना",
        dosage: "45–50 kg प्रति एकड़",
        application: "ब्रॉडकास्टिंग या फर्टिगेशन",
        benefits: "पत्तियों की वृद्धि, पत्तियों का रंग बेहतर, उत्पादन बढ़ता है",
      },
      {
        id: 2,
        section: "उर्वरक",
        name: "DAP",
        img: new URL("../assets/dap.jpg", import.meta.url).href,
        short: "नाइट्रोजन + फॉस्फोरस",
        crops: "दालें, तिलहन, अनाज",
        dosage: "40–50 kg प्रति एकड़",
        application: "बेसल एप्लिकेशन",
        benefits: "मजबूत जड़ विकास और प्रारंभिक वृद्धि",
      },
      {
        id: 3,
        section: "उर्वरक",
        name: "पोटाश (MOP)",
        img: new URL("../assets/potash.jpg", import.meta.url).href,
        short: "फसल प्रतिरोध बढ़ाता है",
        crops: "फल, सब्जियाँ, कपास",
        dosage: "20–25 kg प्रति एकड़",
        application: "मिट्टी में मिलाकर",
        benefits: "फल का आकार, रंग और रोग प्रतिरोध बढ़ाता है",
      },
      {
        id: 4,
        section: "कीटनाशक",
        name: "इनसेक्टिसाइड",
        img: new URL("../assets/insecticide.jpg", import.meta.url).href,
        short: "कीड़ों को नियंत्रित करता है",
        crops: "कपास, सब्जियाँ, दालें",
        dosage: "2–3 ml प्रति लीटर",
        application: "पत्तियों पर छिड़काव",
        benefits: "एफिड्स, बोरर्स, केटरपिलर नियंत्रित करता है",
      },
      {
        id: 5,
        section: "कीटनाशक",
        name: "फंगसाइड",
        img: new URL("../assets/fungicide.jpg", import.meta.url).href,
        short: "फंगल रोग नियंत्रित करता है",
        crops: "धान, गेहूं, सब्जियाँ",
        dosage: "1.5–2 g प्रति लीटर",
        application: "पत्तियों पर छिड़काव",
        benefits: "ब्लाइट, रस्ट, मिल्ड्यू से बचाता है",
      },
      {
        id: 6,
        section: "पोषक तत्व",
        name: "माइक्रोन्यूट्रिएंट मिक्स",
        img: new URL("../assets/micronutrient.jpg", import.meta.url).href,
        short: "उत्पादन और गुणवत्ता बढ़ाता है",
        crops: "सभी फसलें",
        dosage: "5–10 g प्रति लीटर",
        application: "पत्तियों पर छिड़काव",
        benefits: "पोषक तत्व की कमी रोकता है, फसल स्वास्थ्य बेहतर",
      }
    ]
  },

  mr: {
    title: "🧪 शेती रसायने (औषधी)",
    subtitle: "वैज्ञानिक पिक संरक्षण आणि पोषण उपाय",
    searchPlaceholder: "औषधी शोधा...",
    viewDetails: "तपशील पहा",
    close: "बंद करा",
    sections: ["खते", "कीटकनाशक", "पोषक घटक"],
    data: [
      {
        id: 1,
        section: "खते",
        name: "युरिया",
        img: new URL("../assets/urea.jpg", import.meta.url).href,
        short: "उच्च नायट्रोजन खत",
        crops: "गहू, तांदूळ, मक्याचे, ऊस",
        dosage: "45–50 kg प्रति एकर",
        application: "ब्रॉडकास्टिंग किंवा फर्टिगेशन",
        benefits: "पर्ण वाढ, पानांचा रंग सुधारतो, उत्पादन वाढते",
      },
      {
        id: 2,
        section: "खते",
        name: "DAP",
        img: new URL("../assets/dap.jpg", import.meta.url).href,
        short: "नायट्रोजन + फॉस्फोरस",
        crops: "डाळी, तेलबिया, धान्य",
        dosage: "40–50 kg प्रति एकर",
        application: "बेसल अनुप्रयोग",
        benefits: "मजबूत मुळे आणि प्रारंभिक वाढ",
      },
      {
        id: 3,
        section: "खते",
        name: "पोटॅश (MOP)",
        img: new URL("../assets/potash.jpg", import.meta.url).href,
        short: "पिक प्रतिकारशक्ती वाढवते",
        crops: "फळे, भाज्या, कापूस",
        dosage: "20–25 kg प्रति एकर",
        application: "मातीमध्ये वापर",
        benefits: "फळाचा आकार, रंग आणि रोग प्रतिकार वाढवतो",
      },
      {
        id: 4,
        section: "कीटकनाशक",
        name: "इन्सेक्टिसाईड",
        img: new URL("../assets/insecticide.jpg", import.meta.url).href,
        short: "कीड नियंत्रण",
        crops: "कापूस, भाज्या, डाळी",
        dosage: "2–3 ml प्रति लिटर",
        application: "पानांवर फवारणी",
        benefits: "एफिड्स, बोरर्स, केटरपिलर नियंत्रित करतो",
      },
      {
        id: 5,
        section: "कीटकनाशक",
        name: "फंगसाईड",
        img: new URL("../assets/fungicide.jpg", import.meta.url).href,
        short: "बुरशीजन्य रोग नियंत्रण",
        crops: "तांदूळ, गहू, भाज्या",
        dosage: "1.5–2 g प्रति लिटर",
        application: "पानांवर फवारणी",
        benefits: "ब्लाइट, रस्ट, मिल्ड्यू पासून संरक्षण",
      },
      {
        id: 6,
        section: "पोषक घटक",
        name: "मायक्रोन्यूट्रिएंट मिक्स",
        img: new URL("../assets/micronutrient.jpg", import.meta.url).href,
        short: "उत्पादन आणि गुणवत्ता सुधारतो",
        crops: "सर्व पिके",
        dosage: "5–10 g प्रति लिटर",
        application: "पानांवर फवारणी",
        benefits: "पोषक कमतरता टाळते, पिक आरोग्य सुधारते",
      }
    ]
  }
};

function Agrochemicals() {
  const { i18n } = useTranslation();
  const lang = i18n.language; // en / hi / mr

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
                    onError={(e) => (e.target.src = fallbackImg)}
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
              <li>
                <strong>
                  {lang === "en" ? "Crops" : lang === "hi" ? "फसलें" : "पिके"}:
                </strong>{" "}
                {activeItem.crops}
              </li>
              <li>
                <strong>
                  {lang === "en" ? "Dosage" : lang === "hi" ? "खुराक" : "डोस"}:
                </strong>{" "}
                {activeItem.dosage}
              </li>
              <li>
                <strong>
                  {lang === "en" ? "Application" : lang === "hi" ? "प्रयोग" : "वापर"}:
                </strong>{" "}
                {activeItem.application}
              </li>
              <li>
                <strong>
                  {lang === "en" ? "Benefits" : lang === "hi" ? "लाभ" : "फायदे"}:
                </strong>{" "}
                {activeItem.benefits}
              </li>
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
