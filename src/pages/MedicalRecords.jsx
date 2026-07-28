import { useState } from 'react';
import { Eye, Edit2, Trash2, Search } from 'lucide-react';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';

const MedicalRecords = () => {
  const { patients, addPatient, updatePatient, deletePatient } = useData();
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('');
  const [status, setStatus] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'Male', department: 'Cardiology', doctor: '', status: 'Active'
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ name: '', age: '', gender: 'Male', department: 'Cardiology', doctor: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingId(p.id);
    setFormData({ name: p.name, age: p.age, gender: p.gender, department: p.department, doctor: p.doctor, status: p.status });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updatePatient(editingId, formData);
    } else {
      const initials = formData.name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
      addPatient({
        ...formData,
        avatar: initials,
        color: '#1a73e8',
        email: formData.name.toLowerCase().replace(' ', '.') + '@example.com',
        lastVisit: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(false);
  };

  let filtered = patients;
  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));
  }
  if (dept) {
    filtered = filtered.filter(p => p.department === dept);
  }
  if (status) {
    filtered = filtered.filter(p => p.status === status);
  }

  const statusBadge = (s) => {
    return <span className={`badge ${s === 'Active' ? 'badge-green' : 'badge-red'}`}><span className="badge-dot"></span>{s}</span>;
  };

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">Patients Management</h1>
          <p className="page-subtitle">Patient medical history and records</p>
        </div>
        <button className="btn-primary" onClick={openAddModal}>+ Add Patient</button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '240px', display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--card-bg)', borderRadius: 'var(--radius-sm)', padding: '9px 14px', border: '1px solid var(--border)' }}>
          <Search size={16} color="var(--text-muted)" />
          <input type="text" placeholder="Search by name, ID, doctor..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ background: 'none', border: 'none', fontSize: '13.5px', color: 'var(--text-primary)', width: '100%' }} />
        </div>
        <select style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: '13.5px', color: 'var(--text-primary)', background: 'var(--card-bg)', minWidth: '160px' }} value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="">All Departments</option>
          <option>Cardiology</option>
          <option>Endocrinology</option>
          <option>Pulmonology</option>
          <option>Neurology</option>
        </select>
        <select style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', fontSize: '13.5px', color: 'var(--text-primary)', background: 'var(--card-bg)', minWidth: '130px' }} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient</th>
                <th>Age/Gender</th>
                <th>Department</th>
                <th>Doctor</th>
                <th>Last Visit</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600, color: 'var(--blue)' }}>{p.id}</td>
                  <td>
                    <div className="patient-cell">
                      <div className="avatar-circle" style={{ background: p.color }}>{p.avatar}</div>
                      <div>
                        <div className="patient-name">{p.name}</div>
                        <div className="patient-id">{p.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.age} / {p.gender}</td>
                  <td>{p.department}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.doctor}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.lastVisit}</td>
                  <td>{statusBadge(p.status)}</td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn"><Eye size={14} /></button>
                      <button className="action-btn" onClick={() => openEditModal(p)}><Edit2 size={14} /></button>
                      <button className="action-btn delete" onClick={() => deletePatient(p.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="8"><div className="empty-state"><div className="empty-state-icon">🔍</div><div className="empty-state-text">No patients found</div></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Patient' : 'Add New Patient'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Full Name</label>
            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Age</label>
              <input required type="number" min="0" max="150" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Gender</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <option>Male</option><option>Female</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Department</label>
              <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <option>Cardiology</option><option>Neurology</option><option>Orthopedics</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Doctor</label>
              <input required type="text" value={formData.doctor} onChange={e => setFormData({...formData, doctor: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Status</label>
            <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <option>Active</option><option>Inactive</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" className="btn-primary" style={{ padding: '10px 16px' }}>Save Patient</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MedicalRecords;
