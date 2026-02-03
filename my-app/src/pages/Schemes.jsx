import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";
import "./Schemes.css";

// ================= SCHEME IMAGES =================
const base = import.meta.env.BASE_URL;
const schemeImages = {
  "PMAY-U Physical Progress": `${base}pmay.png`,
  "PMAY-U Financial Assistance": `${base}pmay.png`,
  "MSP Crops": `${base}pmfby.png`,
  "PM-KISAN": `${base}pmkisan.png`,
  default: `${base}schemes.jpg`,
};

const translations = {
  en: {
    schemes_title: "Government Schemes",
    schemes_desc: "Latest Government Schemes data fetched from Data.gov.in",
    search: "Search",
    all_states: "All States",
    export_csv: "Export CSV",
    top_msp: "Top MSP Crops (2023-24)",
    view_details: "View Details",
    previous: "Previous",
    next: "Next",
    page: "Page",
    of: "of",
    close: "Close",
    state: "State",
    scheme: "Scheme",
    details: "Details",
    loading: "Loading...",
    api_missing: "API key missing. Add VITE_DATA_GOV_KEY in .env",
    no_data: "No data found. Please check resource IDs.",
    load_failed: "Failed to load data. Please try again later.",
    pmay_physical: "PMAY-U Physical Progress",
    pmay_financial: "PMAY-U Financial Assistance",
    msp_crops: "MSP Crops",
    particulars: "Particulars",
    ews_lig: "EWS/LIG",
    mig: "MIG",
    total: "Total",
    state_ut: "State/UT",
    houses_sanctioned: "Houses Sanctioned",
    central_assistance: "Central Assistance (Rs in Crores)",
    variety: "Variety",

    // OFFICIAL YOJANA SECTION
    official_section_title: "Official Government Yojana Portals",
    official_section_desc:
      "Verified government websites for detailed and authentic information",
    visit_official: "Visit Official Website →",
  },

  hi: {
    schemes_title: "सरकारी योजनाएँ",
    schemes_desc: "Data.gov.in से नवीनतम सरकारी योजनाओं का डेटा",
    search: "खोजें",
    all_states: "सभी राज्य",
    export_csv: "CSV एक्सपोर्ट",
    top_msp: "शीर्ष MSP फसलें (2023-24)",
    view_details: "विवरण देखें",
    previous: "पिछला",
    next: "अगला",
    page: "पेज",
    of: "का",
    close: "बंद करें",
    state: "राज्य",
    scheme: "योजना",
    details: "विवरण",
    loading: "लोड हो रहा है...",
    api_missing: "API key नहीं मिला। .env में VITE_DATA_GOV_KEY जोड़ें",
    no_data: "डेटा नहीं मिला। resource IDs चेक करें।",
    load_failed: "लोड करने में विफल। बाद में प्रयास करें।",
    pmay_physical: "PMAY-U भौतिक प्रगति",
    pmay_financial: "PMAY-U वित्तीय सहायता",
    msp_crops: "MSP फसलें",
    particulars: "विवरण",
    ews_lig: "EWS/LIG",
    mig: "MIG",
    total: "कुल",
    state_ut: "राज्य/केंद्र शासित प्रदेश",
    houses_sanctioned: "अनुमोदित घर",
    central_assistance: "केंद्रीय सहायता (₹ करोड़ में)",
    variety: "प्रजाति",

    // OFFICIAL YOJANA SECTION
    official_section_title: "आधिकारिक सरकारी योजना पोर्टल",
    official_section_desc:
      "विस्तृत और प्रामाणिक जानकारी के लिए सत्यापित सरकारी वेबसाइट",
    visit_official: "आधिकारिक वेबसाइट देखें →",
  },

  mr: {
    schemes_title: "सरकारी योजना",
    schemes_desc: "Data.gov.in वरून सरकारी योजना डेटा",
    search: "शोधा",
    all_states: "सर्व राज्य",
    export_csv: "CSV एक्सपोर्ट",
    top_msp: "शीर्ष MSP पिके (2023-24)",
    view_details: "तपशील पहा",
    previous: "मागे",
    next: "पुढे",
    page: "पेज",
    of: "चा",
    close: "बंद करा",
    state: "राज्य",
    scheme: "योजना",
    details: "तपशील",
    loading: "लोड करत आहे...",
    api_missing: "API key नाही. .env मध्ये VITE_DATA_GOV_KEY जोडा",
    no_data: "डेटा सापडला नाही. resource IDs तपासा.",
    load_failed: "लोड करण्यात अयशस्वी. नंतर प्रयत्न करा.",
    pmay_physical: "PMAY-U भौतिक प्रगती",
    pmay_financial: "PMAY-U आर्थिक मदत",
    msp_crops: "MSP पिके",
    particulars: "तपशील",
    ews_lig: "EWS/LIG",
    mig: "MIG",
    total: "एकूण",
    state_ut: "राज्य/केंद्र शासित प्रदेश",
    houses_sanctioned: "अनुमोदित घरे",
    central_assistance: "केंद्रीय मदत (₹ कोटीत)",
    variety: "प्रकार",

    // OFFICIAL YOJANA SECTION
    official_section_title: "अधिकृत सरकारी योजना पोर्टल",
    official_section_desc:
      "सविस्तर आणि विश्वसनीय माहितीसाठी अधिकृत सरकारी वेबसाइट्स",
    visit_official: "अधिकृत वेबसाइटला भेट द्या →",
  },
};

const officialSchemes = [
  {
    name: "Pradhan Mantri Awas Yojana – Urban",
    image: `${base}images/pmay.png`,
    link: "https://pmaymis.gov.in/",
    ministry: "Ministry of Housing and Urban Affairs",
  },
  {
    name: "Pradhan Mantri Kisan Samman Nidhi",
    image: `${base}images/pmkisan.png`,
    link: "https://pmkisan.gov.in/",
    ministry: "Ministry of Agriculture & Farmers Welfare",
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana",
    image: `${base}images/pmfby.png`,
    link: "https://pmfby.gov.in/",
    ministry: "Ministry of Agriculture & Farmers Welfare",
  },
  {
    name: "Soil Health Card Scheme",
    image: `${base}images/soil.png`,
    link: "https://soilhealth.dac.gov.in/",
    ministry: "Department of Agriculture",
  },
];

function Schemes() {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const t = (key) => translations[lang][key];

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [page, setPage] = useState(1);
  const [openCard, setOpenCard] = useState(null);
  const [animateCharts, setAnimateCharts] = useState(true);

  const API_KEY = import.meta.env.VITE_DATA_GOV_KEY;
  const pageSize = 9;

  const datasets = [
    {
      name: "PMAY-U Physical Progress",
      resourceId: "aaa29e12-76da-4419-88a1-9641da587cef",
      mapper: (item) => ({
        scheme: t("pmay_physical"),
        state: "N/A",
        details: [
          `${t("particulars")}: ${item.particulars || "N/A"}`,
          `${t("ews_lig")}: ${item.ews_lig || "N/A"}`,
          `${t("mig")}: ${item.mig || "N/A"}`,
          `${t("total")}: ${item._total || "N/A"}`,
        ],
      }),
    },
    {
      name: "PMAY-U Financial Assistance",
      resourceId: "c41856dc-e2c6-4d65-ab9b-9e62c8707b28",
      mapper: (item) => ({
        scheme: t("pmay_financial"),
        state: item.state_ut_nes || "N/A",
        details: [
          `${t("state_ut")}: ${item.state_ut_nes || "N/A"}`,
          `${t("houses_sanctioned")}: ${item.houses_sanctioned_nos_ || "N/A"}`,
          `${t("central_assistance")}: ${item.central_assistance_sanctioned_rs_in_crores_ || "N/A"}`,
        ],
      }),
    },
    {
      name: "MSP Crops",
      resourceId: "1832c7b4-82ef-4734-b2b4-c2e3a38a28d3",
      mapper: (item) => ({
        scheme: `${t("msp_crops")} (${item.commodity || "N/A"})`,
        state: "N/A",
        details: [
          `${t("variety")}: ${item.variety || "N/A"}`,
          `2018-19: ₹${item._2018_19 || "N/A"}`,
          `2019-20: ₹${item._2019_20 || "N/A"}`,
          `2020-21: ₹${item._2020_21 || "N/A"}`,
          `2021-22: ₹${item._2021_22 || "N/A"}`,
          `2022-23: ₹${item._2022_23 || "N/A"}`,
          `2023-24: ₹${item._2023_24 || "N/A"}`,
        ],
      }),
    },
  ];

  useEffect(() => {
    fetchSchemes();
  }, [lang]);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      setError("");

      if (!API_KEY) {
        setError(t("api_missing"));
        console.error("❌ Data.gov API Key missing");
        setLoading(false);
        return;
      }

      console.log("🔄 Fetching schemes from Data.gov.in...");
      const results = await Promise.allSettled(
        datasets.map(async (ds) => {
          console.log(`🔄 Fetching: ${ds.name}...`);
          try {
            const res = await axios.get(
              `https://api.data.gov.in/resource/${ds.resourceId}`,
              {
                params: {
                  "api-key": API_KEY,
                  format: "json",
                  limit: 50,
                  offset: 0,
                },
                timeout: 30000, // Increased to 30 seconds
                headers: {
                  "Accept": "application/json",
                },
              },
            );

            const records = Array.isArray(res.data.records) ? res.data.records : [];
            console.log(`✅ ${ds.name}: Loaded ${records.length} records`);
            return records.map(ds.mapper);
          } catch (err) {
            console.error(`❌ ${ds.name} failed:`, err.message);
            throw err;
          }
        }),
      );

      // Handle settled promises
      const successResults = results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value)
        .flat();

      const failedAPIs = results
        .filter((result) => result.status === "rejected")
        .map((result, idx) => datasets[idx].name);

      if (failedAPIs.length > 0) {
        console.warn(`⚠️ Failed to fetch: ${failedAPIs.join(", ")}`);
      }

      setSchemes(successResults);

      if (successResults.length === 0) {
        setError(t("no_data"));
        console.error("❌ No data fetched from any API");
      } else {
        console.log(`✅ Total schemes loaded: ${successResults.length} from ${results.length - failedAPIs.length} sources`);
      }

      setAnimateCharts(true);
    } catch (err) {
      console.error("❌ Critical error in fetchSchemes:", err.message);
      setError(t("load_failed"));
    } finally {
      setLoading(false);
    }
  };

  const stateList = useMemo(() => {
    const set = new Set();
    schemes.forEach((s) => {
      if (s.state && s.state !== "N/A") set.add(s.state);
    });
    return [...set].sort();
  }, [schemes]);

  const filtered = useMemo(() => {
    let list = schemes;

    if (search.trim()) {
      const s = search.toLowerCase();
      list = list.filter((item) => {
        const stateMatch = item.state.toLowerCase().includes(s);
        const detailMatch = item.details.join(" ").toLowerCase().includes(s);
        return stateMatch || detailMatch;
      });
    }

    if (selectedState) {
      list = list.filter((item) => item.state === selectedState);
    }

    return list;
  }, [schemes, search, selectedState]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const chartData = useMemo(() => {
    const data = [];
    schemes.forEach((s) => {
      if (s.scheme.includes(t("msp_crops"))) {
        const price = Number(
          (s.details.find((d) => d.startsWith("2023-24")) || "").split("₹")[1],
        );
        if (!isNaN(price)) {
          data.push({
            name: s.scheme.replace(`${t("msp_crops")} (`, "").replace(")", ""),
            value: price,
          });
        }
      }
    });
    return data.slice(0, 10);
  }, [schemes, lang]);

  const exportCSV = () => {
    const header = [t("scheme"), t("state"), t("details")].join(",");
    const rows = filtered.map((item) => [
      `"${item.scheme}"`,
      `"${item.state}"`,
      `"${item.details.join(" | ")}"`,
    ]);
    const csv = [header, ...rows.map((r) => r.join(","))].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "gov_schemes.csv";
    link.click();
  };

  return (
    <div className="schemes-page">
      <header className="schemes-header">
        <h1>{t("schemes_title")}</h1>
        <p>{t("schemes_desc")}</p>

        <div className="controls">
          <input
            className="search"
            placeholder={t("search")}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            className="state-select"
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setPage(1);
            }}
          >
            <option value="">{t("all_states")}</option>
            {stateList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button className="export-btn" onClick={exportCSV}>
            {t("export_csv")}
          </button>
        </div>
      </header>

      {loading && <p className="loading">{t("loading")}</p>}
      {error && <p className="error">{error}</p>}

      <div className="charts">
        <div className="chart-card">
          <h3>{t("top_msp")}</h3>
          <ResponsiveContainer width="100%" height="220">
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                animationDuration={800}
                animationEasing="ease-in-out"
                isAnimationActive={animateCharts}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="schemes-grid">
        {!loading &&
          paged.map((scheme, index) => (
            <div className="scheme-card" key={index}>
              <img 
                src={schemeImages[scheme.scheme] || schemeImages["default"]} 
                alt={scheme.scheme}
                className="scheme-img"
              />
              <div className="scheme-content">
                <h3>{scheme.scheme}</h3>
                {scheme.state !== "N/A" && <p className="scheme-state">📍 {scheme.state}</p>}
                <ul className="details-list">
                  {scheme.details.slice(0, 4).map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
                <button
                  className="scheme-btn"
                  onClick={() => setOpenCard(scheme)}
                >
                  {t("view_details")}
                </button>
              </div>
            </div>
          ))}
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          {t("previous")}
        </button>

        <span className="page-info">
          {t("page")} {page} {t("of")} {totalPages || 1}
        </span>

        <button
          className="page-btn"
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage((p) => p + 1)}
        >
          {t("next")}
        </button>
      </div>

      {openCard && (
        <div className="modal-overlay" onClick={() => setOpenCard(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{openCard.scheme}</h2>
              <button className="close-btn" onClick={() => setOpenCard(null)}>
                {t("close")}
              </button>
            </div>

            <div className="modal-state">
              {t("state")}: {openCard.state}
            </div>

            <ul className="details-list">
              {openCard.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* -------- OFFICIAL YOJANA LINKS SECTION -------- */}
      <section className="official-schemes">
        <h2>{t("official_section_title")}</h2>
        <p className="official-desc">{t("official_section_desc")}</p>

        <div className="official-grid">
          {officialSchemes.map((s, i) => (
            <div
              className="official-card"
              key={i}
              style={{ "--delay": `${i * 0.12}s` }}
            >
              <img src={s.image} alt={s.name} />
              <h3>{s.name}</h3>
              <p className="ministry">{s.ministry}</p>
              <a
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="official-link"
              >
                {t("visit_official")}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Schemes;
