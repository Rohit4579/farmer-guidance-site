import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import "./Main.css";

function Main() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleNavigate = () => {
    user ? navigate("/home") : navigate("/login");
  };

  return (
    <section className="landing">
      {/* Background Video */}
      <video className="landing-video" autoPlay muted loop playsInline>
        <source src="/videos/farming.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="landing-gradient" />

      {/* Main Content */}
      <div className="landing-overlay">
        <span className="tagline">Built for Indian Farmers 🌾</span>

        <h1>Farmer Guidance System</h1>

        <p>
          Smart crop advice, live weather alerts, market prices and
          government schemes — all in one simple platform.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions">
          <button className="hero-btn" onClick={handleNavigate}>
            Get Started
          </button>

          <button className="hero-btn ghost" onClick={handleNavigate}>
            Explore Features
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="hero-features">
          <div>🌱 Expert Crop Guidance</div>
          <div>☁️ Weather & Alerts</div>
          <div>💰 Live Market Prices</div>
        </div>

        {/* Image Slider */}
        <div className="image-slider">
          <div className="slider-track">
            <img src="/images/crop.jpg" alt="Crop Guidance" />
            <img src="/images/weather.jpg" alt="Weather Alerts" />
            <img src="/images/market.jpg" alt="Market Prices" />
            <img src="/images/schemes.jpg" alt="Government Schemes" />

            {/* Duplicate for infinite smooth scroll */}
            <img src="/images/crop.jpg" alt="Crop Guidance" />
            <img src="/images/weather.jpg" alt="Weather Alerts" />
            <img src="/images/market.jpg" alt="Market Prices" />
            <img src="/images/schemes.jpg" alt="Government Schemes" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Main;
