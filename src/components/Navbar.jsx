import { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, User, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NotificationDropdown from './NotificationDropdown';
import { useData } from '../context/DataContext';

const Navbar = ({ toggleSidebar }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { patients } = useData();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  // Initialize theme from localStorage only (ignore OS preference)
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.body.classList.add('dark');
    } else {
      // Always default to light mode
      setIsDark(false);
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDark) {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDark(!isDark);
  };

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5); // Max 5 results

  return (
    <header className="navbar">
      <button className="menu-toggle" onClick={toggleSidebar}>
        <Menu size={20} />
      </button>
      
      <div className="search-wrapper" ref={searchRef} style={{ position: 'relative' }}>
        <Search className="search-icon" size={16} />
        <input 
          type="text" 
          placeholder="Search patients by name or ID..." 
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowResults(e.target.value.length > 0);
          }}
          onFocus={() => {
            if (searchQuery.length > 0) setShowResults(true);
          }}
        />
        
        {/* Search Results Dropdown */}
        {showResults && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: 'var(--card-bg)', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            marginTop: '8px', zIndex: 1000, border: '1px solid var(--border)',
            overflow: 'hidden'
          }}>
            {searchResults.length > 0 ? (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {searchResults.map(p => (
                  <li key={p.id} 
                    style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
                    onClick={() => {
                      setShowResults(false);
                      setSearchQuery('');
                      navigate('/records');
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--main-bg)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <div className="avatar-circle" style={{ background: p.color || 'var(--blue)', width: '32px', height: '32px', fontSize: '12px' }}>
                      {p.name[0]}
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>ID: {p.id} · {p.department}</div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px' }}>
                No patients found.
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="navbar-right">
        <button className="notif-btn" onClick={toggleDarkMode} title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="dropdown-container">
          <button className="notif-btn" onClick={() => setNotifOpen(!notifOpen)}>
            <Bell size={18} />
            <span className="notif-dot"></span>
          </button>
          {notifOpen && <NotificationDropdown onClose={() => setNotifOpen(false)} />}
        </div>
        
        <button className="user-avatar-btn">
          <div className="avatar-circle" style={{ background: '#1a73e8' }}>OA</div>
          <div className="user-info">
            <div className="user-name">Omar Abdi</div>
            <div className="user-role">Administrator</div>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
