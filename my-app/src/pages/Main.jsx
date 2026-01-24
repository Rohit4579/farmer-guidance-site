import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import "./Main.css";

function Main() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  return (
    <section className="landing">
      <video className="landing-video" autoPlay muted loop playsInline>
        <source src="/videos/farming.mp4" type="video/mp4" />
      </video>

      <div className="landing-gradient" />

      <div className="landing-overlay">
        <span className="tagline">Built for Indian Farmers 🌾</span>

        <h1>Farmer Guidance System</h1>

        <p>
          Smart crop advice, live weather alerts, market prices and
          government schemes — all in one simple platform.
        </p>

        <div className="hero-actions">
          <button
            className="hero-btn"
            onClick={() => {
              user ? navigate("/home") : navigate("/login");
            }}
          >
            Get Started
          </button>

          <button
            className="hero-btn ghost"
            onClick={() => {
              user ? navigate("/home") : navigate("/login");
            }}
          >
            Explore Features
          </button>
        </div>

        <div className="hero-features">
          <div>🌱 Expert Crop Guidance</div>
          <div>☁️ Weather & Alerts</div>
          <div>💰 Live Market Prices</div>
        </div>

        <div className="scroll-hint">Scroll to explore ↓</div>
      </div>
    </section>
  );
}

export default Main;
