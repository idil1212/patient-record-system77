import { useState } from 'react';
import { Lock, User, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user, updateProfile } = useAuth();

  const [name,            setName]            = useState(user?.name || '');
  const [email,           setEmail]           = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword,     setNewPassword]     = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profileMsg, setProfileMsg] = useState(null);
  const [passMsg,    setPassMsg]    = useState(null);
  const [saving,     setSaving]     = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  const showMsg = (setter, type, text) => {
    setter({ type, text });
    setTimeout(() => setter(null), 4000);
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ name, email });
      showMsg(setProfileMsg, 'success', 'Profile updated successfully!');
    } catch (err) {
      showMsg(setProfileMsg, 'error', err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      showMsg(setPassMsg, 'error', 'Please fill in all password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      showMsg(setPassMsg, 'error', 'New passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      showMsg(setPassMsg, 'error', 'Password must be at least 6 characters.');
      return;
    }
    setSavingPass(true);
    try {
      await updateProfile({ name, email, currentPassword, newPassword });
      setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
      showMsg(setPassMsg, 'success', 'Password updated successfully!');
    } catch (err) {
      showMsg(setPassMsg, 'error', err.message || 'Failed to update password.');
    } finally {
      setSavingPass(false);
    }
  };

  const Alert = ({ msg }) => {
    if (!msg) return null;
    const isSuccess = msg.type === 'success';
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '14px 18px', borderRadius: '12px', fontSize: '14px', marginBottom: '24px', fontWeight: '500',
        background: isSuccess ? 'var(--green-light)' : 'var(--red-light)',
        color: isSuccess ? 'var(--green-text)' : 'var(--red-text)',
        border: `1.5px solid ${isSuccess ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`
      }}>
        {isSuccess ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
        {msg.text}
      </div>
    );
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and system preferences</p>
      </div>

      <div className="profile-section">
        <div className="profile-avatar">
          {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
        </div>
        <div>
          <div className="profile-name">{user?.name}</div>
          <div className="profile-email">{user?.email}</div>
          <div className="profile-role"><span className="badge badge-blue">{user?.role}</span></div>
        </div>
      </div>

      <div className="settings-grid">
        <div className="settings-section">
          <div className="settings-section-title">
            <Lock size={20} color="var(--primary)" /> Security Settings
          </div>
          <div className="settings-section-sub">Update your password to keep your account secure</div>

          <Alert msg={passMsg} />
          <form onSubmit={handlePasswordSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input type="password" placeholder="••••••••" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="form-input" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input type="password" placeholder="••••••••" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input type="password" placeholder="••••••••" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="form-input" />
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={savingPass} style={{ marginTop: '8px', padding: '14px 28px', width: 'fit-content' }}>
              {savingPass ? 'Saving...' : 'Update Password'}
            </button>
          </form>
        </div>

        <div className="settings-section">
          <div className="settings-section-title">
            <User size={20} color="var(--primary)" /> Profile Settings
          </div>
          <div className="settings-section-sub">Update your personal information and contact details</div>

          <Alert msg={profileMsg} />
          <form onSubmit={handleProfileSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-input" />
            </div>
            <button type="submit" className="btn-primary" disabled={saving} style={{ marginTop: '8px', padding: '14px 28px', width: 'fit-content' }}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
