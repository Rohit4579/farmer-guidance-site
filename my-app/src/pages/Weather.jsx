import { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

function Weather() {
  const { t, i18n } = useTranslation();

  const [city, setCity] = useState("Mumbai");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = import.meta.env.VITE_WEATHER_KEY;

  const fetchWeather = async () => {
    if (!city) return alert(t("enter_city"));

    setLoading(true);
    try {
      if (!apiKey) {
        console.error("❌ Weather API Key missing");
        alert("API key not configured. Check .env file.");
        setLoading(false);
        return;
      }

      console.log("🔄 Fetching weather for:", city);
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1`,
        { timeout: 10000 }
      );

      console.log("✅ Weather data fetched:", res.data);
      setWeather(res.data.current);
      setForecast(res.data.forecast.forecastday[0].hour.slice(0, 6));
    } catch (error) {
      console.error("❌ Weather API Error:", error.message);
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);
      alert(`${t("city_not_found")} - ${error.message}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getAlert = () => {
    if (!weather) return null;

    if (weather.temp_c > 38)
      return { type: "red", text: t("alert_heat") };

    if (weather.precip_mm > 20)
      return { type: "red", text: t("alert_rain") };

    if (weather.temp_c > 32)
      return { type: "yellow", text: t("alert_hot") };

    return { type: "green", text: t("alert_ok") };
  };

  const suggestCrops = () => {
    if (!weather) return "—";
    if (weather.temp_c > 30 && weather.humidity > 70)
      return t("crop_rice_sugar_maize");
    if (weather.temp_c < 20) return t("crop_wheat_barley_gram");
    return t("crop_mustard_pulses_veg");
  };

  return (
    <div className="weather-page">

      <h1>{t("weather_title")}</h1>
      <p>{t("weather_subtitle")}</p>

      {/* Search */}
      <div className="weather-box">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder={t("enter_city")}
        />
        <button onClick={fetchWeather}>{t("get_weather")}</button>
      </div>

      {loading && <p className="loading">{t("loading")}</p>}

      {weather && (
        <div className="weather-details">
          {/* Main weather */}
          <div className="weather-main">
            <img
              src={weather.condition.icon}
              alt={weather.condition.text}
              className="weather-icon"
            />
            <div>
              <p className="temp">{weather.temp_c}°C</p>
              <p className="condition">{weather.condition.text}</p>
            </div>
          </div>

          {/* Alerts */}
          <div className={`alert ${getAlert().type}`}>
            {getAlert().text}
          </div>

          {/* Indicators */}
          <div className="indicators">
            <div className="indicator-card">
              💧 {t("humidity")}
              <strong>{weather.humidity}%</strong>
            </div>
            <div className="indicator-card">
              🌧 {t("rainfall")}
              <strong>{weather.precip_mm} mm</strong>
            </div>
          </div>

          <h3>{t("suggested")}</h3>
          <p>{suggestCrops()}</p>

          <h3>{t("forecast")}</h3>
          <ul>
            {forecast.map((f, i) => (
              <li key={i}>
                {f.time.split(" ")[1]} — {f.temp_c}°C — {f.condition.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Weather;
