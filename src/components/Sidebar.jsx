import { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, ClipboardList, Pill, FlaskConical, CreditCard, BarChart2, Settings, Users, LogOut, Activity, X, Droplet } from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/appointments', name: 'Appointments', icon: Calendar, badge: 4 },
    { path: '/records', name: 'Patients', icon: ClipboardList },
    { path: '/bloodbank', name: 'Blood Bank', icon: Droplet },
    { path: '/prescriptions', name: 'Prescriptions', icon: Pill },
    { path: '/billing', name: 'Billing', icon: CreditCard },
    { path: '/reports', name: 'Reports', icon: BarChart2 },
    { path: '/settings', name: 'Settings', icon: Settings },
    { path: '/users', name: 'User Management', icon: Users },
  ];

  const handleLogout = () => {
    setShowLogoutModal(false);
    navigate('/login');
  };

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon"><Activity size={20} color="white" /></div>
          <div className="logo-text">
            <span className="logo-name">MedCare HMS</span>
            <span className="logo-sub">Hospital System</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => window.innerWidth <= 768 && toggleSidebar()}>
                  <item.icon className="nav-icon" size={18} />
                  {item.name}
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(9,14,29,0.65)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'fadeIn 0.2s ease'
        }}>
          <div style={{
            background: 'var(--card)', borderRadius: '20px', padding: '36px',
            width: '380px', boxShadow: '0 32px 80px rgba(9,14,29,0.3), 0 0 0 1px rgba(37,99,235,0.08)',
            textAlign: 'center', border: '1px solid var(--card-border)',
            animation: 'slideUp 0.28s cubic-bezier(0.34,1.56,0.64,1)'
          }}>
            <div style={{
              width: '68px', height: '68px', borderRadius: '50%',
              background: 'var(--red-light)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', margin: '0 auto 20px',
              boxShadow: '0 4px 20px rgba(239,68,68,0.2)'
            }}>
              <LogOut size={28} color="var(--red)" />
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 800, color: 'var(--text-h)', margin: '0 0 10px', letterSpacing: '-0.3px' }}>
              Sign Out?
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-2)', margin: '0 0 28px', lineHeight: 1.65, fontWeight: 500 }}>
              Ma hubtaa inaad ka bixid rabto? Waxaad u baahan doontaa inaad mar labaad gasho.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  flex: 1, padding: '13px', borderRadius: '12px',
                  border: '1.5px solid var(--border)', background: 'var(--bg)',
                  fontSize: '14px', fontWeight: 700, color: 'var(--text)',
                  cursor: 'pointer', transition: 'all .2s', fontFamily: 'var(--font)'
                }}
                onMouseEnter={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.color = 'var(--primary)'; }}
                onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text)'; }}
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                style={{
                  flex: 1, padding: '13px', borderRadius: '12px',
                  border: 'none', background: 'linear-gradient(135deg,#ef4444,#dc2626)',
                  fontSize: '14px', fontWeight: 700, color: '#fff',
                  cursor: 'pointer', boxShadow: '0 4px 18px rgba(239,68,68,0.4)',
                  transition: 'all .2s', fontFamily: 'var(--font)'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(239,68,68,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(239,68,68,0.4)'; }}
              >
                Yes, Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
