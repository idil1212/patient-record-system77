import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [email,    setEmail]    = useState('admin@medcare.so');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please enter email and password.'); return; }
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      background: '#ffffff',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Left panel */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        alignItems: 'center', padding: '60px', position: 'relative', overflow: 'hidden',
        background: '#ffffff', borderRight: '1px solid #e8edf5'
      }}>
        <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(26,115,232,0.05)' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '-60px', width: '250px', height: '250px', borderRadius: '50%', background: 'rgba(26,115,232,0.04)' }} />

        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px',
            background: 'linear-gradient(135deg,#1a73e8,#0d5bc4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px', boxShadow: '0 8px 32px rgba(26,115,232,0.4)'
          }}>
            <Activity size={36} color="white" />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#1e3a8a', margin: '0 0 10px' }}>MedCare HMS</h1>
          <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 48px' }}>Hospital Management System</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '340px' }}>
            {[
              { icon: '🔒', title: 'Secure Access', desc: 'JWT-based authentication & role permissions' },
              { icon: '📊', title: 'Real-time Analytics', desc: 'Live dashboards & reports' },
              { icon: '🏥', title: 'Complete HMS', desc: 'Patients, billing, prescriptions & more' },
            ].map((f, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: '#f8faff', borderRadius: '12px',
                padding: '14px 18px', border: '1px solid #e2e8f5', textAlign: 'left'
              }}>
                <span style={{ fontSize: '22px' }}>{f.icon}</span>
                <div>
                  <div style={{ color: '#1e3a8a', fontWeight: 600, fontSize: '13px' }}>{f.title}</div>
                  <div style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: '460px', background: 'linear-gradient(160deg, #0f1e33 0%, #1a2d45 100%)', display: 'flex',
        flexDirection: 'column', justifyContent: 'center', padding: '60px 48px',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.4)', borderLeft: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', margin: '0 0 8px' }}>Welcome back 👋</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Sign in to your administrator account</p>
        </div>

        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '10px',
            padding: '12px 16px', marginBottom: '20px', color: '#dc2626', fontSize: '13px'
          }}>⚠️ {error}</div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: '7px' }}>Email Address</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '11px 14px', background: 'rgba(255,255,255,0.06)' }}>
              <Mail size={16} color="#94a3b8" />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#ffffff', width: '100%', background: 'transparent' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: '7px' }}>Password</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '11px 14px', background: 'rgba(255,255,255,0.06)' }}>
              <Lock size={16} color="#94a3b8" />
              <input
                type={showPass ? 'text' : 'password'} value={password}
                onChange={e => setPassword(e.target.value)} placeholder="Enter your password"
                style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#ffffff', width: '100%', background: 'transparent' }}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0 }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: '8px', padding: '10px 14px', fontSize: '12px', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
            💡 Demo: <strong>admin@medcare.so</strong> / <strong>admin123</strong>
          </div>

          <button type="submit" disabled={loading} style={{
            background: loading ? '#93b4e8' : 'linear-gradient(135deg,#1a73e8,#0d5bc4)',
            color: '#fff', border: 'none', borderRadius: '10px', padding: '14px',
            fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(26,115,232,0.4)', transition: 'all .2s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}>
            {loading ? (
              <><span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />Signing in...</>
            ) : 'Sign In →'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <a href="/forgot-password" onClick={(e) => { e.preventDefault(); navigate('/forgot-password'); }} style={{ color: '#60a5fa', fontSize: '13px', textDecoration: 'none', fontWeight: 500 }}>
            Forgot Password? Reset it here
          </a>
        </div>

        <p style={{ marginTop: '32px', fontSize: '12px', color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>
          MedCare HMS v2.0 · © 2026 All Rights Reserved
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Login;
