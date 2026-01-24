function CropModal({ open, crop, onClose }) {
  if (!open || !crop) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          X
        </button>

        <img src={crop.img} alt={crop.name} className="modal-img" />
        <h2>{crop.name}</h2>
        <div className={`modal-badge badge-${crop.type}`}>{crop.badge}</div>

        <h3>Tips</h3>
        <ul>
          {(crop.tips || []).map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>

        <div className="modal-extra">
          <p><strong>Yield:</strong> {crop.yield} ton/ha</p>
          <p><strong>Water:</strong> {crop.water}</p>
        </div>
      </div>
    </div>
  );
}

export default CropModal;
