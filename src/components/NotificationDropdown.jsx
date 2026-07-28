const NotificationDropdown = ({ onClose }) => {
  return (
    <div className="notif-dropdown" style={{ position: 'absolute', top: 'calc(100% + 10px)', right: 0, width: '320px', background: 'var(--card-bg)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)', zIndex: 150 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontSize: '13.5px', fontWeight: 700 }}>Notifications</span>
        <button style={{ fontSize: '11.5px', color: 'var(--blue)', background: 'none', border: 'none', cursor: 'pointer' }} onClick={onClose}>Close</button>
      </div>
      <div style={{ display: 'flex', gap: '12px', padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--blue-light)' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#dbeafe', flexShrink: 0 }}>📅</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600 }}>New appointment scheduled</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Ali Hasan – 5 minutes ago</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '12px', padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--blue-light)' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#dcfce7', flexShrink: 0 }}>💊</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600 }}>Prescription refill requested</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>RX-2484 – Hani Hasan – 1 hour ago</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '12px', padding: '12px 16px' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', flexShrink: 0 }}>✅</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600 }}>Lab results available</span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Yusuf Ali – Yesterday</span>
        </div>
      </div>
    </div>
  );
};

export default NotificationDropdown;
