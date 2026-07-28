import { useState } from 'react';
import { Eye, Edit2, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';

const UserManagement = () => {
  const { users, addUser, updateUser, deleteUser } = useData();
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Doctor',
    department: 'General',
    status: 'Active',
    initials: '',
    color: '#1a73e8'
  });

  const filtered = filter === 'all' ? users : users.filter(u => u.role === filter);

  const statusBadge = (s) => {
    return <span className={`badge ${s === 'Active' ? 'badge-green' : 'badge-red'}`}><span className="badge-dot"></span>{s}</span>;
  };

  const roleBadge = (r) => {
    const map = {
      'Doctor': 'badge-blue', 'Nurse': 'badge-teal', 'Admin': 'badge-purple',
      'Receptionist': 'badge-amber', 'Patient': 'badge-gray'
    };
    return <span className={`badge ${map[r]}`}>{r}</span>;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', role: 'Doctor', department: 'General', status: 'Active', initials: '', color: '#1a73e8' });
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      status: user.status,
      initials: user.initials,
      color: user.color
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Auto-generate initials if name changes
    const inits = formData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'U';

    if (editingId) {
      updateUser(editingId, { ...formData, initials: inits });
    } else {
      const colors = ['#1a73e8', '#22c55e', '#d97706', '#7c3aed', '#ec4899'];
      const randColor = colors[Math.floor(Math.random() * colors.length)];
      addUser({
        ...formData,
        initials: inits,
        color: randColor,
        createdAt: new Date().toISOString().split('T')[0]
      });
    }
    
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Manage system users and access roles</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div className="filter-tabs" style={{ marginBottom: 0 }}>
            {['all', 'Doctor', 'Nurse', 'Admin', 'Receptionist'].map(f => (
              <button 
                key={f} 
                className={`filter-tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : f}s
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={openAddModal}>+ Add User</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="patient-cell">
                      <div className="avatar-circle" style={{ background: u.color || '#7c3aed' }}>{u.initials || (u.name ? u.name.substring(0, 2).toUpperCase() : 'U')}</div>
                      <div>
                        <div className="patient-name">{u.name}</div>
                        <div className="patient-id">{u.id || u.userId}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-primary)' }}>{u.email}</td>
                  <td>{roleBadge(u.role)}</td>
                  <td style={{ color: 'var(--text-primary)' }}>{u.department}</td>
                  <td>{statusBadge(u.status)}</td>
                  <td style={{ color: 'var(--text-primary)', fontSize: '12.5px' }}>{u.createdAt}</td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn" onClick={() => openEditModal(u)}><Edit2 size={14} /></button>
                      <button className="action-btn delete" onClick={() => {
                        if (window.confirm('Are you sure you want to delete this user?')) deleteUser(u.id);
                      }}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                    No users found for this role.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? "Edit User Details" : "Add New User"}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Role</label>
              <select className="form-control" name="role" value={formData.role} onChange={handleChange}>
                <option value="Doctor">Doctor</option>
                <option value="Nurse">Nurse</option>
                <option value="Admin">Admin</option>
                <option value="Receptionist">Receptionist</option>
              </select>
            </div>
            <div className="form-group">
              <label>Department</label>
              <select className="form-control" name="department" value={formData.department} onChange={handleChange}>
                <option value="General">General</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Admin">Admin</option>
                <option value="Front Desk">Front Desk</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select className="form-control" name="status" value={formData.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ flex: 1 }}>{editingId ? 'Update User' : 'Save User'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UserManagement;
