function CompareModal({ open, crops, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Compare Crops</h2>

        <table>
          <thead>
            <tr>
              <th>Crop</th>
              <th>Yield (tons/ha)</th>
              <th>Water Use (%)</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {crops.map((c) => (
              <tr key={c.name}>
                <td>{c.name}</td>
                <td>{c.yield}</td>
                <td>{c.waterPercent}%</td>
                <td>{c.type}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default CompareModal;
