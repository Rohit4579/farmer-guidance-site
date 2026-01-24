import { useState } from "react";
import CropCard from "./CropCard";
import CropModal from "./CropModal";
import CompareModal from "./CompareModal";
import { useTranslation } from "react-i18next";

function CropList({ season, crops }) {
  const { t } = useTranslation();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("none");
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  const filteredCrops = (crops || [])
    .filter((crop) => {
      if (filter === "all") return true;
      return (crop.type || "food") === filter;
    })
    .filter((crop) =>
      (crop.name || "").toLowerCase().includes(search.toLowerCase())
    );

  const sortedCrops = filteredCrops.sort((a, b) => {
    if (sort === "yield") return b.yield - a.yield;
    if (sort === "water") {
      const order = { Low: 1, Medium: 2, High: 3 };
      return order[a.water] - order[b.water];
    }
    return 0;
  });

  const handleCompare = (crop, checked) => {
    if (checked) setCompareList([...compareList, crop]);
    else setCompareList(compareList.filter((c) => c.name !== crop.name));
  };

  return (
    <div className={`${season}-theme`}>
      <header className="season-header">
        <h1>
          {season === "kharif"
            ? t("kharif_title")
            : t("rabi_title")}
        </h1>
        <p>
          {season === "kharif"
            ? t("kharif_subtitle")
            : t("rabi_subtitle")}
        </p>
      </header>

      <div className="search-filter">
        <input
          type="text"
          placeholder={t("search")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">{t("all")}</option>
          <option value="cash">{t("cash")}</option>
          <option value="food">{t("food")}</option>
          <option value="oil">{t("oil")}</option>
          <option value="vegetable">{t("vegetable")}</option>
          <option value="fodder">{t("fodder")}</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="none">{t("sort")}</option>
          <option value="yield">{t("yield")}</option>
          <option value="water">{t("water")}</option>
        </select>
      </div>

      <div className="crop-container">
        {sortedCrops.map((crop) => (
          <CropCard
            key={crop.name}
            crop={crop}
            badge={crop.badge || "Crop"}
            onClick={(crop) => setSelectedCrop(crop)}
            onCompare={handleCompare}
            checked={compareList.some((c) => c.name === crop.name)}
          />
        ))}
      </div>

      {compareList.length > 1 && (
        <button className="compare-btn" onClick={() => setShowCompare(true)}>
          {t("compare")} ({compareList.length})
        </button>
      )}

      <CropModal
        open={!!selectedCrop}
        crop={selectedCrop}
        onClose={() => setSelectedCrop(null)}
      />

      <CompareModal
        open={showCompare}
        crops={compareList}
        onClose={() => setShowCompare(false)}
      />
    </div>
  );
}

export default CropList;
