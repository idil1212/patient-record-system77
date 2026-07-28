import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, Mail, Lock, KeyRound, ArrowLeft } from 'lucide-react';
import { authService } from '../services/authService';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!email || !newPassword) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      await authService.resetPassword(email, newPassword);
      setSuccess('Password has been successfully reset! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.message || 'Failed to reset password.');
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
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px',
            background: 'linear-gradient(135deg,#1a73e8,#0d5bc4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px', boxShadow: '0 8px 32px rgba(26,115,232,0.4)'
          }}>
            <KeyRound size={36} color="white" />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#1e3a8a', margin: '0 0 10px' }}>Password Recovery</h1>
          <p style={{ color: '#64748b', fontSize: '14px', margin: '0 0 48px' }}>Reset your access securely</p>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: '460px', background: 'linear-gradient(160deg, #0f1e33 0%, #1a2d45 100%)', display: 'flex',
        flexDirection: 'column', justifyContent: 'center', padding: '60px 48px',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.4)', borderLeft: '1px solid rgba(255,255,255,0.06)'
      }}>
        <div style={{ marginBottom: '36px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', margin: '0 0 8px' }}>Reset Password</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: 0 }}>Enter your details to create a new password</p>
        </div>

        {error && (
          <div style={{
            background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '10px',
            padding: '12px 16px', marginBottom: '20px', color: '#dc2626', fontSize: '13px'
          }}>⚠️ {error}</div>
        )}
        
        {success && (
          <div style={{
            background: '#dcfce7', border: '1px solid #86efac', borderRadius: '10px',
            padding: '12px 16px', marginBottom: '20px', color: '#166534', fontSize: '13px'
          }}>✅ {success}</div>
        )}

        <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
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
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: '7px' }}>New Password</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '11px 14px', background: 'rgba(255,255,255,0.06)' }}>
              <Lock size={16} color="#94a3b8" />
              <input
                type="password" value={newPassword}
                onChange={e => setNewPassword(e.target.value)} 
                style={{ border: 'none', outline: 'none', fontSize: '14px', color: '#ffffff', width: '100%', background: 'transparent' }}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{
            background: loading ? '#93b4e8' : 'linear-gradient(135deg,#1a73e8,#0d5bc4)',
            color: '#fff', border: 'none', borderRadius: '10px', padding: '14px',
            fontSize: '15px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 4px 14px rgba(26,115,232,0.4)', transition: 'all .2s', marginTop: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}>
            {loading ? 'Processing...' : 'Reset Password'}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <Link to="/login" style={{ color: '#60a5fa', fontSize: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={16} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
