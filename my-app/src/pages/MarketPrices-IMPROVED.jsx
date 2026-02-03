import { useEffect, useState, memo } from "react";
import axios from "axios";
import "./MarketPrices.css";
import { useTranslation } from "react-i18next";
import { useCallback } from "react";

const CACHE_KEY = "mandi_prices_cache";
const CACHE_TIME = 30 * 60 * 1000; // 30 mins

const base = import.meta.env.BASE_URL;

// ================= CROP IMAGES MAPPING =================
const cropImages = {
  // Local Images
  Rice: `${base}Rice.jpeg`,
  Wheat: `${base}Wheat.jpeg`,
  Cotton: `${base}Cotton.jpeg`,
  Soyabean: `${base}Soyabeen.jpeg`,
  Potato: `${base}Potato.jpeg`,
  Onion: `${base}Onion.jpeg`,
  Tomato: `${base}Tomato.jpeg`,
  Chilli: `${base}Chilli.jpeg`,
  Brinjal: `${base}Brinjal.jpeg`,
  Garlic: `${base}Garlic.jpeg`,
  Pumpkin: `${base}pumpkin.jpeg`,
  Maize: `${base}Maize.jpeg`,
  Sugarcane: `${base}Sugarcane.jpeg`,
  Barley: `${base}Barley.jpeg`,
  Mustard: `${base}Mohari.jpeg`,
  Gram: `${base}Gram.jpeg`,
  Peas: `${base}Matar.jpeg`,
  Lentils: `${base}Lentils.jpeg`,
  Linseed: `${base}Linceed.jpeg`,
  Sunflower: `${base}Sunflower.jpeg`,
  Groundnut: `${base}Bhuimug.jpeg`,
  Tur: `${base}Gram.jpeg`,
  Turmeric: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Turmeric_root.jpg/640px-Turmeric_root.jpg",
  Kundru: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Kundru.jpg/640px-Kundru.jpg",
  Carrot: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Carrots_Red.jpg/640px-Carrots_Red.jpg",
  Radish: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Radish_Mooli.jpg/640px-Radish_Mooli.jpg",
  Cucumber: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Cucumber_and_basil.jpg/640px-Cucumber_and_basil.jpg",
  Cabbage: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Cabbage_head_spring_02.jpg/640px-Cabbage_head_spring_02.jpg",
  Cauliflower: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Cauliflower.jpg/640px-Cauliflower.jpg",
  "Bitter Gourd": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Bitter_melon_pod.jpg/640px-Bitter_melon_pod.jpg",
  "Bottle Gourd": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Bottle-gourd.jpg/640px-Bottle-gourd.jpg",
  "Ridge Gourd": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Ridge-gourd.jpg/640px-Ridge-gourd.jpg",
  Spinach: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Spinach-Buddha.jpg/640px-Spinach-Buddha.jpg",
  Capsicum: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Bell_Peppers_different_colors.jpg/640px-Bell_Peppers_different_colors.jpg",
  Okra: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Okra_Lady_Finger.jpg/640px-Okra_Lady_Finger.jpg",
  Drumstick: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Drumstick_or_Saragavo.jpg/640px-Drumstick_or_Saragavo.jpg",
  Mint: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Mentha_x_piperita_001.JPG/640px-Mentha_x_piperita_001.JPG",
  Lemon: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Lemon.jpg/640px-Lemon.jpg",
  Orange: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole_and_split.jpg/640px-Oranges_-_whole_and_split.jpg",
  Apple: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Red_Apple.jpg/640px-Red_Apple.jpg",
  Banana: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Banana-Chocolate-Chip-Cookies-Recipe.jpg/640px-Banana-Chocolate-Chip-Cookies-Recipe.jpg",
  Papaya: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Pawpaw_and_cross_section.jpg/640px-Pawpaw_and_cross_section.jpg",
  Mango: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Hapus_Mango.jpg/640px-Hapus_Mango.jpg",
  Guava: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Guava_Whole_and_Segment.jpg/640px-Guava_Whole_and_Segment.jpg",
  Pineapple: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Pineapple_and_cross_section.jpg/640px-Pineapple_and_cross_section.jpg",
  Coconut: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Coconut_Cocos_nucifera.jpg/640px-Coconut_Cocos_nucifera.jpg",
  Ginger: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Ginger-1.jpg/640px-Ginger-1.jpg",
  "Pigeon Peas": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Pigeon_peas.jpg/640px-Pigeon_peas.jpg",
  "Betel Leaf": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Betel_leaves.JPG/640px-Betel_leaves.JPG",
  Pomegranate: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Pomegranate_fruit.jpg/640px-Pomegranate_fruit.jpg",
  Watermelon: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Watermelon_and_cross_section.jpg/640px-Watermelon_and_cross_section.jpg",
  Muskmelon: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Cantaloupe_05.jpg/640px-Cantaloupe_05.jpg",
  "Sweet Potato": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Sweet_potato_je.jpg/640px-Sweet_potato_je.jpg",
  Yam: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Yam_je.jpg/640px-Yam_je.jpg",
  Beetroot: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Beetroot.jpg/640px-Beetroot.jpg",
  Turnip: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Turnips.jpg/640px-Turnips.jpg",
  Guar: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Cyamopsis_tetragonoloba.jpg/640px-Cyamopsis_tetragonoloba.jpg",
  Ber: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ziziphus_mauritiana_fruit2.jpg/640px-Ziziphus_mauritiana_fruit2.jpg",
  Moong: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Pigeon_peas.jpg/640px-Pigeon_peas.jpg",
  Urad: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Pigeon_peas.jpg/640px-Pigeon_peas.jpg",
  Sesame: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Sesame_Seeds_01.jpg/640px-Sesame_Seeds_01.jpg",
  Jute: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Jute_Plant_Closeup.jpg/640px-Jute_Plant_Closeup.jpg",
  Ragi: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Eleusine_coracana.jpg/640px-Eleusine_coracana.jpg",
  Castor: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Ricinus_communis_005.jpg/640px-Ricinus_communis_005.jpg",
};

const fallbackImg = "https://via.placeholder.com/300x300?text=Crop+Image";

// ================= GET IMAGE URL =================
function getImageUrl(cropName) {
  if (!cropName) return fallbackImg;

  // Direct match
  if (cropImages[cropName]) {
    return cropImages[cropName];
  }

  // Case-insensitive match
  const lowerCrop = cropName.toLowerCase().trim();
  for (const [key, url] of Object.entries(cropImages)) {
    if (key.toLowerCase() === lowerCrop) {
      return url;
    }
  }

  // Partial match
  for (const [key, url] of Object.entries(cropImages)) {
    if (key.toLowerCase().includes(lowerCrop) || lowerCrop.includes(key.toLowerCase())) {
      return url;
    }
  }

  // Fallback to Unsplash
  const query = encodeURIComponent(cropName);
  return `https://source.unsplash.com/800x600/?${query},agriculture`;
}

// ================= NORMALIZE COMMODITY =================
function normalizeCommodity(raw = "") {
  const name = raw.toLowerCase().trim();
  
  if (name.includes("paddy") || name.includes("rice")) return "Rice";
  if (name.includes("wheat")) return "Wheat";
  if (name.includes("cotton")) return "Cotton";
  if (name.includes("soyabean") || name.includes("soybean")) return "Soyabean";
  if (name.includes("potato")) return "Potato";
  if (name.includes("onion")) return "Onion";
  if (name.includes("tomato")) return "Tomato";
  if (name.includes("chilli") || name.includes("green chilli")) return "Chilli";
  if (name.includes("brinjal")) return "Brinjal";
  if (name.includes("garlic")) return "Garlic";
  if (name.includes("pumpkin")) return "Pumpkin";
  if (name.includes("maize") || name.includes("corn")) return "Maize";
  if (name.includes("sugarcane")) return "Sugarcane";
  if (name.includes("barley")) return "Barley";
  if (name.includes("mustard")) return "Mustard";
  if (name.includes("gram")) return "Gram";
  if (name.includes("peas")) return "Peas";
  if (name.includes("lentil")) return "Lentils";
  if (name.includes("linseed")) return "Linseed";
  if (name.includes("sunflower")) return "Sunflower";
  if (name.includes("groundnut") || name.includes("peanut")) return "Groundnut";
  
  return raw;
}

// ================= GROUP BY COMMODITY =================
function groupByCommodity(data) {
  return data.reduce((acc, item) => {
    const key = normalizeCommodity(item.commodity);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}

function MarketPrices() {
  const { t, i18n } = useTranslation();
  
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("ALL");

  // ================= LOAD (CACHE FIRST) =================
  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { data, time } = JSON.parse(cached);
      if (Date.now() - time < CACHE_TIME) {
        setRecords(data);
        return;
      }
    }
    loadPrices();
  }, []);

  // ================= ENHANCED FETCH DATA FROM MULTIPLE SOURCES =================
  const loadPrices = async () => {
    setLoading(true);
    try {
      const apiKey = import.meta.env.VITE_DATA_GOV_KEY;

      console.log("🔄 Fetching comprehensive market data from all sources...");
      
      let allData = [];

      // ========== SOURCE 1: PRIMARY AGMARK ==========
      try {
        console.log("📡 Source 1: AGMARK Market Data (9ef84268)...");
        const res = await axios.get(
          "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070",
          {
            params: {
              "api-key": apiKey,
              format: "json",
              limit: 1500,
              offset: 0,
            },
            headers: { "Accept": "application/json" },
            timeout: 25000,
          }
        );

        const records = Array.isArray(res.data.records) ? res.data.records : [];
        if (records.length > 0) {
          console.log(`✅ AGMARK: ${records.length} records loaded`);
          allData = [...allData, ...records];
        }
      } catch (err) {
        console.warn(`⚠️ AGMARK failed: ${err.message}`);
      }

      // ========== SOURCE 2: PAGINATED DATA ==========
      try {
        console.log("📡 Source 2: Market Prices (Paginated)...");
        let offset = 0;
        let pageData = [];
        let pageCount = 0;

        for (let page = 0; page < 10; page++) {
          try {
            const res = await axios.get(
              "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070",
              {
                params: {
                  "api-key": apiKey,
                  format: "json",
                  limit: 500,
                  offset: offset,
                },
                headers: { "Accept": "application/json" },
                timeout: 20000,
              }
            );

            const records = Array.isArray(res.data.records) ? res.data.records : [];
            if (records.length === 0) break;

            pageData = [...pageData, ...records];
            offset += 500;
            pageCount++;
            console.log(`  📥 Page ${pageCount}: ${records.length} records`);
          } catch (err) {
            console.warn(`  ⚠️ Pagination stopped at page ${pageCount + 1}`);
            break;
          }
        }

        if (pageData.length > allData.length) {
          console.log(`✅ Paginated: ${pageData.length} total records`);
          allData = pageData;
        }
      } catch (err) {
        console.warn(`⚠️ Pagination failed: ${err.message}`);
      }

      // ========== SOURCE 3: AGRICULTURAL PRICES ==========
      try {
        console.log("📡 Source 3: Commodity Prices API...");
        const res = await axios.get(
          "https://api.data.gov.in/resource/e4ff4bde-4577-41aa-a76c-a2d831564888",
          {
            params: {
              "api-key": apiKey,
              format: "json",
              limit: 1000,
            },
            headers: { "Accept": "application/json" },
            timeout: 25000,
          }
        );

        const records = Array.isArray(res.data.records) ? res.data.records : [];
        if (records.length > 0) {
          const mapped = records.map((item) => ({
            commodity: item.commodity || item.name || "Unknown",
            market: item.market || item.mandi || "Market",
            state: item.state || item.state_name || "Unknown",
            min_price: Number(item.min_price || item.minimum_price || 0),
            max_price: Number(item.max_price || item.maximum_price || 0),
            modal_price: Number(item.modal_price || item.average_price || 0),
            arrival_date: item.arrival_date || item.date || new Date().toISOString().split("T")[0],
          }));
          console.log(`✅ Commodity Prices: ${mapped.length} records`);
          allData = [...allData, ...mapped];
        }
      } catch (err) {
        console.warn(`⚠️ Commodity Prices failed: ${err.message}`);
      }

      // ========== DEDUPLICATE AND NORMALIZE ==========
      const uniqueMap = new Map();
      allData.forEach((item) => {
        const normalized = {
          commodity: normalizeCommodity(item.commodity || "Unknown"),
          market: item.market || "Market",
          state: item.state || "Unknown",
          min_price: Number(item.min_price || 0),
          max_price: Number(item.max_price || 0),
          modal_price: Number(item.modal_price || 0),
          arrival_date: item.arrival_date || new Date().toISOString().split("T")[0],
        };

        const key = `${normalized.commodity}|${normalized.market}|${normalized.state}`;
        if (!uniqueMap.has(key)) {
          uniqueMap.set(key, normalized);
        }
      });

      const normalizedData = Array.from(uniqueMap.values());

      // Sort by date and commodity
      normalizedData.sort((a, b) => {
        const dateA = new Date(b.arrival_date || 0);
        const dateB = new Date(a.arrival_date || 0);
        const dateDiff = dateA - dateB;
        return dateDiff !== 0 ? dateDiff : a.commodity.localeCompare(b.commodity);
      });

      setRecords(normalizedData);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: normalizedData, time: Date.now() }));

      console.log(`✅ Total unique records: ${normalizedData.length}`);
      console.log(`📊 Unique crops: ${new Set(normalizedData.map((r) => r.commodity)).size}`);
      console.log(`📊 Unique states: ${new Set(normalizedData.map((r) => r.state)).size}`);
      console.log(`📊 States:`, [...new Set(normalizedData.map((r) => r.state))].sort());

      if (normalizedData.length === 0) {
        throw new Error("No data from any API source");
      }
    } catch (err) {
      console.error("❌ All APIs failed, using fallback data:", err.message);
      
      // FALLBACK DATA WITH COMPREHENSIVE STATE COVERAGE
      const sampleData = [
        { commodity: "Rice", market: "Indore", state: "MP", min_price: 1200, max_price: 1500, modal_price: 1350, arrival_date: "2024-01-15" },
        { commodity: "Rice", market: "Pune", state: "Maharashtra", min_price: 1250, max_price: 1550, modal_price: 1400, arrival_date: "2024-01-15" },
        { commodity: "Rice", market: "Amritsar", state: "Punjab", min_price: 1300, max_price: 1600, modal_price: 1450, arrival_date: "2024-01-15" },
        { commodity: "Rice", market: "Delhi", state: "Delhi", min_price: 1350, max_price: 1650, modal_price: 1500, arrival_date: "2024-01-15" },
        { commodity: "Rice", market: "Bangalore", state: "Karnataka", min_price: 1400, max_price: 1700, modal_price: 1550, arrival_date: "2024-01-15" },
        
        { commodity: "Wheat", market: "Indore", state: "MP", min_price: 2100, max_price: 2400, modal_price: 2250, arrival_date: "2024-01-15" },
        { commodity: "Wheat", market: "Ludhiana", state: "Punjab", min_price: 2200, max_price: 2500, modal_price: 2350, arrival_date: "2024-01-15" },
        { commodity: "Wheat", market: "Hisar", state: "Haryana", min_price: 2250, max_price: 2550, modal_price: 2400, arrival_date: "2024-01-15" },
        
        { commodity: "Cotton", market: "Nagpur", state: "Maharashtra", min_price: 5500, max_price: 6000, modal_price: 5750, arrival_date: "2024-01-15" },
        { commodity: "Cotton", market: "Aurangabad", state: "Maharashtra", min_price: 5400, max_price: 5900, modal_price: 5650, arrival_date: "2024-01-15" },
        { commodity: "Cotton", market: "Akola", state: "Maharashtra", min_price: 5600, max_price: 6100, modal_price: 5850, arrival_date: "2024-01-15" },
        
        { commodity: "Potato", market: "Mumbai", state: "Maharashtra", min_price: 1000, max_price: 1300, modal_price: 1150, arrival_date: "2024-01-15" },
        { commodity: "Potato", market: "Delhi", state: "Delhi", min_price: 1100, max_price: 1400, modal_price: 1250, arrival_date: "2024-01-15" },
        { commodity: "Potato", market: "Bangalore", state: "Karnataka", min_price: 1050, max_price: 1350, modal_price: 1200, arrival_date: "2024-01-15" },
        
        { commodity: "Onion", market: "Delhi", state: "Delhi", min_price: 1800, max_price: 2200, modal_price: 2000, arrival_date: "2024-01-15" },
        { commodity: "Onion", market: "Bangalore", state: "Karnataka", min_price: 1700, max_price: 2100, modal_price: 1900, arrival_date: "2024-01-15" },
        { commodity: "Onion", market: "Pune", state: "Maharashtra", min_price: 1750, max_price: 2150, modal_price: 1950, arrival_date: "2024-01-15" },
        
        { commodity: "Tomato", market: "Bangalore", state: "Karnataka", min_price: 1500, max_price: 2000, modal_price: 1750, arrival_date: "2024-01-15" },
        { commodity: "Tomato", market: "Mumbai", state: "Maharashtra", min_price: 1600, max_price: 2100, modal_price: 1850, arrival_date: "2024-01-15" },
        { commodity: "Tomato", market: "Delhi", state: "Delhi", min_price: 1550, max_price: 2050, modal_price: 1800, arrival_date: "2024-01-15" },
        
        { commodity: "Maize", market: "Indore", state: "MP", min_price: 1800, max_price: 2100, modal_price: 1950, arrival_date: "2024-01-15" },
        { commodity: "Maize", market: "Pune", state: "Maharashtra", min_price: 1850, max_price: 2150, modal_price: 2000, arrival_date: "2024-01-15" },
        
        { commodity: "Sugarcane", market: "Pune", state: "Maharashtra", min_price: 3500, max_price: 4000, modal_price: 3750, arrival_date: "2024-01-15" },
        { commodity: "Sugarcane", market: "Aurangabad", state: "Maharashtra", min_price: 3400, max_price: 3900, modal_price: 3650, arrival_date: "2024-01-15" },
      ];
      setRecords(sampleData);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: sampleData, time: Date.now() }));
      console.log(`✅ Using fallback data: ${sampleData.length} records`);
    } finally {
      setLoading(false);
    }
  };

  // ================= FILTER =================
  const filtered = records.filter((item) => {
    const q = search.toLowerCase();
    const matchSearch =
      item.commodity?.toLowerCase().includes(q) ||
      item.market?.toLowerCase().includes(q);

    // Only filter by state if a specific state is selected (not "ALL")
    const matchState = stateFilter === "ALL" || item.state === stateFilter;
    return matchSearch && matchState;
  });

  const grouped = groupByCommodity(filtered);
  
  // Debug logging
  console.log("📊 Records loaded:", records.length);
  console.log("📊 Filtered records:", filtered.length);
  console.log("📊 Grouped commodities:", Object.keys(grouped).length);
  console.log("📊 State filter:", stateFilter);

  // ================= STATE LIST (FROM ALL RECORDS) =================
  const states = ["ALL", ...Array.from(new Set(records.map((r) => r.state))).sort()];

  // ================= GROUP BY COMMODITY (FROM FILTERED DATA) =================
  const allCropsWithImages = Object.entries(grouped)
    .map(([commodityName, items]) => ({
      name: commodityName,
      image: getImageUrl(commodityName),
      priceData: items // All price records for this commodity in selected state/all states
    }))
    .filter(crop => {
      // Filter by search query
      const q = search.toLowerCase();
      const matchSearch = crop.name.toLowerCase().includes(q);
      return matchSearch;
    })
    .sort((a, b) => a.name.localeCompare(b.name)); // Sort alphabetically

  return (
    <div className="market-page">
      <header className="market-header">
        <h1>{t("market_title")}</h1>
        <p>{t("market_title")}</p>
      </header>

      {/* FILTER BAR */}
      <div className="market-filters">
        <input
          placeholder={t("search_crop")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
          {states.map((s) => (
            <option key={s} value={s}>
              {s === "ALL" ? t("all_states") : s}
            </option>
          ))}
        </select>
      </div>

      {/* GRID */}
      {loading ? (
        <p className="loading">{t("loading")}</p>
      ) : allCropsWithImages.length > 0 ? (
        <div>
          {allCropsWithImages.map((crop) => (
            <div className="commodity-group" key={crop.name}>
              <h2>{crop.name}</h2>
              <div className="market-grid">
                {crop.priceData.map((item, i) => (
                  <div className="price-card" key={i}>
                    <img 
                      src={crop.image} 
                      alt={crop.name}
                      onError={(e) => { e.target.src = fallbackImg; }}
                      style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                    />
                    <p>
                      {item.market}, {item.state}
                    </p>
                    <p>{t("min_price")}: ₹{item.min_price}</p>
                    <p>{t("max_price")}: ₹{item.max_price}</p>
                    <strong>{t("modal_price")}: ₹{item.modal_price}</strong>
                    <small>{t("date")}: {item.arrival_date}</small>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="market-empty">No data found</p>
      )}
    </div>
  );
}

export default memo(MarketPrices);
