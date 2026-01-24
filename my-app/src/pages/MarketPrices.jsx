import { useEffect, useState, memo } from "react";
import axios from "axios";
import "./MarketPrices.css";
import { useTranslation } from "react-i18next";

/* ================= IMAGES ================= */
const base = import.meta.env.BASE_URL;

const cropImages = {
  Paddy: `${base}Rice.jpeg`,
  Rice: `${base}Rice.jpeg`,
  Wheat: `${base}Wheat.jpeg`,
  Cotton: `${base}Cotton.jpeg`,
  Soyabean: `${base}Soyabean.jpeg`,
  Potato: `${base}Potato.jpeg`,
  Onion: `${base}Onion.jpeg`,
  Tomato: `${base}Tomate.jpeg`,
  GreenChilli: `${base}Chilli.jpeg`,
  Brinjal: `${base}Brinjal.jpeg`,
  Garlic: `${base}Garlic.jpeg`,
  Pumpkin: `${base}pumpkin.jpeg`,
  BengalGram: `${base}gram.jpeg`,
  CorianderSeed: `${base}coriander.jpeg`,
  ElephantYam: `${base}elephantyam.jpeg`,

  Soanf: `${base}Soanf.jpeg`,
  Papaya: `${base}papaya.jpeg`,
  Mustard: `${base}mustard.jpeg`,
  Carrot: `${base}carrot.jpeg`,
  Cauliflower: `${base}cauliflower.jpeg`,
  Raddish: `${base}raddish.jpeg`,
  PegeonPea: `${base}pigeonpea.jpeg`,
  Bajra: `${base}bajra.jpeg`,
  ArharDal: `${base}arhardal.jpeg`,
  MustardOil: `${base}mustardoil.jpeg`,
  Beetroot: `${base}beetroot.jpeg`,
};


const fallbackImg = `${base}fallback.jpeg`;

/* ================= UI TEXT ================= */
const UI = {
  en: {
    title: "Market Prices",
    subtitle: "Live mandi rates across India",
    min: "Min",
    max: "Max",
    modal: "Modal",
    date: "Date",
    loading: "Loading...",
  },
  hi: {
    title: "बाजार मूल्य",
    subtitle: "सर्व भारतातील मंडी दर",
    min: "किमान",
    max: "कमाल",
    modal: "मॉडल",
    date: "तारीख",
    loading: "लोड हो रहा है...",
  },
  mr: {
    title: "बाजार भाव",
    subtitle: "सर्व भारतातील मंडी दर",
    min: "किमान",
    max: "कमाल",
    modal: "मॉडल",
    date: "तारीख",
    loading: "लोड होत आहे...",
  },
};

/* ================= MASTER CROP MAP ================= */
const CROP_MAP = {
  Paddy: { en: "Paddy", hi: "भात", mr: "भात" },
  Rice: { en: "Rice", hi: "चावल", mr: "तांदूळ" },
  Wheat: { en: "Wheat", hi: "गहू", mr: "गहू" },
  Cotton: { en: "Cotton", hi: "कपास", mr: "कापूस" },
  Soyabean: { en: "Soyabean", hi: "सोयाबीन", mr: "सोयाबीन" },
  BengalGram: { en: "Bengal Gram", hi: "चना", mr: "हरभरा" },
  GreenChilli: { en: "Green Chilli", hi: "हरी मिर्च", mr: "हिरवी मिरची" },
  ElephantYam: { en: "Elephant Yam", hi: "सुरन", mr: "सुरण" },
  CorianderSeed: { en: "Coriander Seed", hi: "धनिया", mr: "धणे" },
  Potato: { en: "Potato", hi: "आलू", mr: "बटाटा" },
  Onion: { en: "Onion", hi: "प्याज", mr: "कांदा" },
  Tomato: { en: "Tomato", hi: "टमाटर", mr: "टोमॅटो" },
  Brinjal: { en: "Brinjal", hi: "बैंगन", mr: "वांगी" },
  Garlic: { en: "Garlic", hi: "लहसुन", mr: "लसूण" },
  Pumpkin: { en: "Pumpkin", hi: "कद्दू", mr: "भोपळा" },
  Ginger: { en: "Ginger", hi: "अदरक", mr: "आले" },
  Jowar: { en: "Jowar", hi: "ज्वार", mr: "ज्वारी" },
  BlackGram: { en: "Black Gram", hi: "उड़द", mr: "उडीद" },
  Lentil: { en: "Lentil", hi: "मसूर", mr: "मसूर" },
  FieldPea: { en: "Field Pea", hi: "मटर", mr: "वाटाणा" },
  GreenGramDal: { en: "Green Gram Dal", hi: "मूंग दाल", mr: "मूग डाळ" },
  Bhindi: { en: "Bhindi", hi: "भिंडी", mr: "भेंडी" },
  Capsicum: { en: "Capsicum", hi: "शिमला मिर्च", mr: "ढोबळी मिरची" },
  Soanf: { en: "Soanf", hi: "सोआँफ", mr: "सोआँफ" },
  Papaya: { en: "Papaya", hi: "पपीता", mr: "पपई" },
  Mustard: { en: "Mustard", hi: "सरसों", mr: "मोहरी" },
  Carrot: { en: "Carrot", hi: "गाजर", mr: "गाजर" },
  Cauliflower: { en: "Cauliflower", hi: "फूलगोभी", mr: "फुलकोबी" },
  Raddish: { en: "Raddish", hi: "मूली", mr: "मुळा" },
  PegeonPea: { en: "Pigeon Pea", hi: "अरहर", mr: "तूर" },
  Bajra: { en: "Bajra", hi: "बाजरा", mr: "बाजरी" },
  ArharDal: { en: "Arhar Dal", hi: "अरहर दाल", mr: "तूर डाळ" },
  MustardOil: { en: "Mustard Oil", hi: "सरसों का तेल", mr: "मोहरीचे तेल" },
  Beetroot: { en: "Beetroot", hi: "चुकंदर", mr: "बीट" },
};

/* ================= NORMALIZER ================= */
function normalizeCommodity(raw = "") {
  const name = raw.toLowerCase();

  if (name.includes("paddy")) return "Paddy";
  if (name.includes("rice")) return "Rice";
  if (name.includes("wheat")) return "Wheat";
  if (name.includes("cotton")) return "Cotton";
  if (name.includes("soyabean")) return "Soyabean";
  if (name.includes("bengal")) return "BengalGram";
  if (name.includes("green chilli")) return "GreenChilli";
  if (name.includes("chilli")) return "GreenChilli";
  if (name.includes("elephant yam") || name.includes("suran"))
    return "ElephantYam";
  if (name.includes("corriander") || name.includes("coriander"))
    return "CorianderSeed";
  if (name.includes("potato")) return "Potato";
  if (name.includes("onion")) return "Onion";
  if (name.includes("tomato")) return "Tomato";
  if (name.includes("brinjal")) return "Brinjal";
  if (name.includes("garlic")) return "Garlic";
  if (name.includes("pumpkin")) return "Pumpkin";
  if (name.includes("ginger")) return "Ginger";
  if (name.includes("jowar") || name.includes("sorghum")) return "Jowar";
  if (name.includes("black gram") || name.includes("urd")) return "BlackGram";
  if (name.includes("lentil") || name.includes("masur")) return "Lentil";
  if (name.includes("field pea")) return "FieldPea";
  if (name.includes("green gram dal") || name.includes("moong"))
    return "GreenGramDal";
  if (name.includes("bhindi")) return "Bhindi";
  if (name.includes("capsicum")) return "Capsicum";

  return raw;
}

/* ================= COMPONENT ================= */
function MarketPrices() {
  const { i18n } = useTranslation();
  const lang = i18n.language || "mr";
  const t = UI[lang];

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPrices();
  }, []);

  const loadPrices = async () => {
    setLoading(true);
    const res = await axios.get(
      "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070",
      {
        params: {
          "api-key": import.meta.env.VITE_DATA_GOV_KEY,
          format: "json",
          limit: 50,
        },
      },
    );
    setData(res.data.records || []);
    setLoading(false);
  };

  return (
    <div className="market-page">
      <header className="market-header">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      <div className="market-grid">
        {loading ? (
          <p className="loading">{t.loading}</p>
        ) : (
          data.map((item, idx) => {
            const key = normalizeCommodity(item.commodity);
            const crop = CROP_MAP[key];

            return (
              <div className="price-card" key={idx}>
                <img
                  src={cropImages[key] || fallbackImg}
                  alt={crop?.[lang] || item.commodity}
                />

                <h3 className="crop-title">
                  {crop?.[lang] || crop?.en || item.commodity}
                </h3>

                <p className="location">
                  {item.market}, {item.state}
                </p>

                <p>
                  {t.min}: ₹{item.min_price}
                </p>
                <p>
                  {t.max}: ₹{item.max_price}
                </p>
                <strong>
                  {t.modal}: ₹{item.modal_price}
                </strong>
                <small>
                  {t.date}: {item.arrival_date}
                </small>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default memo(MarketPrices);
