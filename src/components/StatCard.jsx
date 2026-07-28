const StatCard = ({ icon, trend, trendUp, value, label, iconBg }) => {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon-wrap" style={{ background: iconBg }}>
          {icon}
        </div>
        <span className={`stat-trend ${trendUp ? 'trend-up' : 'trend-down'}`}>
          {trendUp ? '▲' : '▼'} {trend}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default StatCard;
