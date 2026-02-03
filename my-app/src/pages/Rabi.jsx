import CropList from "../components/CropList";
import { useTranslation } from "react-i18next";

function Rabi() {
  const { t } = useTranslation();

  /* ===============================
     FARMER LOCATION (SIMULATED)
     dry | moderate | wet
  ================================ */
  const farmerRegion = "moderate";

  const crops = [
    {
      name: t("wheat"),
      localName: "गेहूं / गहू",
      tips: [t("cool_climate"), t("light_rain"), t("well_drained_soil")],
      img: "/Wheat.jpeg",
      type: "food",
      badge: t("food_crop"),
      yield: 5.5,
      waterPercent: 70,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("barley"),
      localName: "जौ / जव",
      tips: [t("cool_weather"), t("low_water"), t("sandy_loam_soil")],
      img: "/Barley.jpeg",
      type: "food",
      badge: t("food_crop"),
      yield: 4.0,
      waterPercent: 55,
      suitableRegions: ["dry", "moderate"],
      season: "rabi",
    },
    {
      name: t("mustard"),
      localName: "सरसों / मोहरी",
      tips: [t("dry_climate"), t("low_water"), t("well_drained_soil")],
      img: "/Mohari.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 2.1,
      waterPercent: 40,
      suitableRegions: ["dry"],
      season: "rabi",
    },
    {
      name: t("gram"),
      localName: "चना / हरभरा",
      tips: [t("cool_dry_weather"), t("low_water"), t("loamy_soil")],
      img: "/Gram.jpeg",
      type: "pulses",
      badge: t("pulses"),
      yield: 1.8,
      waterPercent: 35,
      suitableRegions: ["dry"],
      season: "rabi",
    },
    {
      name: t("peas"),
      localName: "मटर / वाटाणा",
      tips: [t("cool_weather"), t("moderate_water"), t("fertile_soil")],
      img: "/Matar.jpeg",
      type: "pulses",
      badge: t("pulses"),
      yield: 2.2,
      waterPercent: 45,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("lentils"),
      localName: "मसूर / मसूर",
      tips: [t("cool_climate"), t("low_water"), t("well_drained_soil")],
      img: "/Lentils.jpeg",
      type: "pulses",
      badge: t("pulses"),
      yield: 1.6,
      waterPercent: 30,
      suitableRegions: ["dry"],
      season: "rabi",
    },
    {
      name: t("linseed"),
      localName: "अलसी / जवस",
      tips: [t("cool_climate"), t("moderate_water"), t("sandy_loam_soil")],
      img: "/Linceed.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 1.5,
      waterPercent: 40,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("sunflower"),
      localName: "सूरजमुखी / सूर्यफूल",
      tips: [t("sunny_weather"), t("moderate_water"), t("well_drained_soil")],
      img: "/Sunflower.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 2.0,
      waterPercent: 50,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("potato"),
      localName: "आलू / बटाटा",
      tips: [t("cool_climate"), t("high_water"), t("loamy_soil")],
      img: "/Potato.jpeg",
      type: "vegetable",
      badge: t("vegetable"),
      yield: 7.0,
      waterPercent: 85,
      suitableRegions: ["wet"],
      season: "rabi",
    },
    {
      name: t("onion"),
      localName: "प्याज / कांदा",
      tips: [t("cool_climate"), t("moderate_water"), t("sandy_loam_soil")],
      img: "/Onion.jpeg",
      type: "vegetable",
      badge: t("vegetable"),
      yield: 4.8,
      waterPercent: 65,
      suitableRegions: ["moderate"],
      season: "rabi",
    },

    // 🔹 ADDITIONAL IMPORTANT RABI CROPS

    {
      name: t("oats"),
      localName: "जई / जई",
      tips: [t("cool_climate"), t("moderate_water"), t("loamy_soil")],
      img: "/Oats.jpeg",
      type: "fodder",
      badge: t("fodder_crop"),
      yield: 4.5,
      waterPercent: 60,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("berseem"),
      localName: "बरसीम",
      tips: [t("cool_climate"), t("high_water"), t("fertile_soil")],
      img: "/Berseem.jpeg",
      type: "fodder",
      badge: t("fodder_crop"),
      yield: 6.0,
      waterPercent: 80,
      suitableRegions: ["wet"],
      season: "rabi",
    },
    {
      name: t("coriander"),
      localName: "धनिया",
      tips: [t("cool_weather"), t("low_water"), t("well_drained_soil")],
      img: "/Fenugreek.jpeg",
      type: "spice",
      badge: t("spice_crop"),
      yield: 1.4,
      waterPercent: 30,
      suitableRegions: ["dry"],
      season: "rabi",
    },

    {
      name: t("garlic"),
      localName: "लहसुन",
      tips: [t("cool_climate"), t("moderate_water"), t("well_drained_soil")],
      img: "/Garlic.jpeg",
      type: "vegetable",
      badge: t("vegetable"),
      yield: 6.2,
      waterPercent: 65,
      suitableRegions: ["moderate"],
      season: "rabi",
    },
    {
      name: t("isabgol"),
      localName: "इसबगोल",
      tips: [t("cool_dry_weather"), t("low_water"), t("sandy_soil")],
      img: "/Isabgol.jpeg",
      type: "medicinal",
      badge: t("medicinal_crop"),
      yield: 1.1,
      waterPercent: 25,
      suitableRegions: ["dry"],
      season: "rabi",
    },
  ];

  /* ===============================
     LOCATION-BASED HIGHLIGHT
  ================================ */
  const enhancedCrops = crops.map((crop) => ({
    ...crop,
    recommendedForLocation: crop.suitableRegions.includes(farmerRegion),
  }));

  return (
    <CropList
      season="rabi"
      crops={enhancedCrops}
      highlightLocation={true}
      farmerRegion={farmerRegion}
    />
  );
}

export default Rabi;
