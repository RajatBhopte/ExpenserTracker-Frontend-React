function SummaryCard({ label, amount, icon, type }) {
  return (
    <div className={`summary-card ${type}`}>
      <div className="summary-header">
        <div className="summary-label">{label}</div>
        <div className="summary-icon">{icon}</div>
      </div>
      <div className="summary-amount">
        <span className="currency">₹</span>
        <span>{amount}</span>
      </div>
    </div>
  );
}

export default SummaryCard;
