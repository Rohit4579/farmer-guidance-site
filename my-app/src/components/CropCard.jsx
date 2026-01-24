import React from "react";

function CropCard({ crop, onCompare }) {
  return (
    <div className="crop-card">
      <img className="crop-img" src={crop.img} alt={crop.name} />

      <div className="crop-content">
        <span className="badge">{crop.badge}</span>
        <h3>{crop.name}</h3>

        <ul className="guidance-list">
          {crop.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>

        {/* Yield & Water */}
        <div className="crop-stats">
          <p><b>Yield:</b> {crop.yield} tons/ha</p>
          <p><b>Water:</b> {crop.waterPercent}%</p>
        </div>

        {/* Compare checkbox */}
        <div className="compare-box">
          <input
            type="checkbox"
            onChange={(e) => onCompare(crop, e.target.checked)}
          />
          <label>Compare</label>
        </div>
      </div>
    </div>
  );
}

export default CropCard;
