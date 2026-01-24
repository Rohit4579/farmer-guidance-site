import CropList from "../components/CropList";
import { useTranslation } from "react-i18next";

function Rabi() {
  const { t } = useTranslation();

  const crops = [
    {
      name: t("wheat"),
      tips: [t("cool_climate"), t("light_rain"), t("well_drained_soil")],
      img: "/Wheat.jpeg",
      type: "food",
      badge: t("food_crop"),
      yield: 5.5,
      waterPercent: 70,
    },
    {
      name: t("barley"),
      tips: [t("cool_weather"), t("low_water"), t("sandy_loam_soil")],
      img: "/Barley.jpeg",
      badge: t("food_crop"),
      yield: 4.0,
      waterPercent: 55,
    },
    {
      name: t("mustard"),
      tips: [t("dry_climate"), t("less_water"), t("well_drained_soil")],
      img: "/Mohari.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 2.1,
      waterPercent: 40,
    },
    {
      name: t("gram"),
      tips: [t("cool_dry_weather"), t("low_water"), t("loamy_soil")],
      img: "https://images.unsplash.com/photo-1589923188900-6c3e4e7b0d5a?auto=format&fit=crop&w=800&q=60",
      type: "food",
      badge: t("pulses"),
      yield: 1.8,
      waterPercent: 35,
    },
    {
      name: t("peas"),
      tips: [t("cool_weather"), t("moderate_water"), t("fertile_soil")],
      img: "/matar.jpeg",
      type: "food",
      badge: t("pulses"),
      yield: 2.2,
      waterPercent: 45,
    },
    {
      name: t("lentils"),
      tips: [t("cool_climate"), t("low_water"), t("well_drained_soil")],
      img: "/lentils.jpeg",
      type: "food",
      badge: t("pulses"),
      yield: 1.6,
      waterPercent: 30,
    },
    {
      name: t("linseed"),
      tips: [t("cool_climate"), t("moderate_water"), t("sandy_loam_soil")],
      img: "/Linceed.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 1.5,
      waterPercent: 40,
    },
    {
      name: t("sunflower"),
      tips: [t("sunny_weather"), t("moderate_water"), t("well_drained_soil")],
      img: "/Sunflower.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 2.0,
      waterPercent: 50,
    },
    {
      name: t("potato"),
      tips: [t("cool_climate"), t("high_water"), t("loamy_soil")],
      img: "/Potato.jpeg",
      type: "food",
      badge: t("vegetable"),
      yield: 7.0,
      waterPercent: 85,
    },
    {
      name: t("onion"),
      tips: [t("cool_climate"), t("moderate_water"), t("sandy_loam_soil")],
      img: "/Onion.jpeg",
      type: "vegetable",
      badge: t("vegetable"),
      yield: 4.8,
      waterPercent: 65,
    },
  ];

  return <CropList season="rabi" crops={crops} />;
}

export default Rabi;
