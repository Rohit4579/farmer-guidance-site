import CropList from "../components/CropList";
import { useTranslation } from "react-i18next";

function Kharif() {
  const { t } = useTranslation();

  const crops = [
    {
      name: t("rice"),
      tips: [t("high_water"), t("clayey_soil")],
      img: "/Rice.jpeg",
      type: "food",
      badge: t("best_choice"),
      yield: 6.5,
      waterPercent: 95,
    },
    {
      name: t("cotton"),
      tips: [t("bright_sun"), t("black_soil")],
      img: "/Cotton.jpeg",
      type: "cash",
      badge: t("cash_crop"),
      yield: 2.3,
      waterPercent: 70,
    },
    {
      name: t("maize"),
      tips: [t("warm_climate"), t("moderate_rain")],
      img: "/Maize.jpeg",
      type: "food",
      badge: t("food_crop"),
      yield: 4.2,
      waterPercent: 60,
    },
    {
      name: t("sugarcane"),
      tips: [t("high_water"), t("warm_climate")],
      img: "/Sugarcane.jpeg",
      type: "cash",
      badge: t("cash_crop"),
      yield: 8.0,
      waterPercent: 90,
    },
    {
      name: t("soybean"),
      tips: [t("moderate_rain"), t("well_drained_soil")],
      img: "/Soyabeen.jpeg",
      type: "food",
      badge: t("protein_crop"),
      yield: 2.8,
      waterPercent: 55,
    },
    {
      name: t("groundnut"),
      tips: [t("warm_weather"), t("sandy_soil")],
      img: "/Bhuimug.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 2.0,
      waterPercent: 50,
    },
    {
      name: t("bajra"),
      tips: [t("hot_climate"), t("low_water")],
      img: "/Barley.jpeg",
      type: "food",
      badge: t("drought_crop"),
      yield: 1.8,
      waterPercent: 30,
    },
    {
      name: t("jowar"),
      tips: [t("hot_climate"), t("low_rainfall")],
      img: "/Jowar.jpeg",
      type: "food",
      badge: t("drought_crop"),
      yield: 2.1,
      waterPercent: 35,
    },
    {
      name: t("tur"),
      tips: [t("warm_weather"), t("low_water")],
      img: "/Tur.jpeg",
      type: "food",
      badge: t("pulses"),
      yield: 1.4,
      waterPercent: 25,
    },
    {
      name: t("til"),
      tips: [t("warm_climate"), t("low_water")],
      img: "/Til.jpeg",
      type: "oil",
      badge: t("oil_crop"),
      yield: 1.2,
      waterPercent: 20,
    },
  ];

  return <CropList season="kharif" crops={crops} />;
}

export default Kharif;
