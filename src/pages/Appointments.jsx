import { useState } from 'react';
import { Eye, Edit2, Trash2, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';

const Appointments = () => {
  const { appointments, addAppointment, updateAppointment, deleteAppointment } = useData();
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewItem, setViewItem] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    patient: '', doctor: '', department: 'Cardiology',
    date: '', time: '', type: 'Consultation', status: 'Confirmed'
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ patient: '', doctor: '', department: 'Cardiology', date: '', time: '', type: 'Consultation', status: 'Confirmed' });
    setIsModalOpen(true);
  };

  const openEditModal = (a) => {
    setEditingId(a.id);
    setFormData({ patient: a.patient, doctor: a.doctor, department: a.department || 'Cardiology', date: a.date, time: a.time, type: a.type, status: a.status });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Ma hubtaa inaad tirtirto balantaan?')) {
      await deleteAppointment(id);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateAppointment(editingId, formData);
    } else {
      const initials = formData.patient.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      await addAppointment({ ...formData, avatar: initials, color: '#1a73e8' });
    }
    setIsModalOpen(false);
  };

  const filteredAppts = filter === 'all' ? appointments : appointments.filter(a => a.status === filter);

  const statusBadge = (status) => {
    const map = { 'Confirmed': 'badge-green', 'Pending': 'badge-amber', 'Cancelled': 'badge-red' };
    return <span className={`badge ${map[status] || 'badge-gray'}`}><span className="badge-dot"></span>{status}</span>;
  };

  const getCount = (status) => status === 'all' ? appointments.length : appointments.filter(a => a.status === status).length;

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">Appointments</h1>
          <p className="page-subtitle">Manage and track patient appointments</p>
        </div>
        <button className="btn-primary" onClick={openAddModal}>+ Schedule</button>
      </div>

      <div className="filter-tabs">
        {['all', 'Confirmed', 'Pending', 'Cancelled'].map(f => (
          <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f} <span className="filter-count">{getCount(f)}</span>
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Patient</th><th>Doctor</th><th>Department</th>
                <th>Date & Time</th><th>Type</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppts.map(a => (
                <tr key={a.id}>
                  <td>
                    <div className="patient-cell">
                      <div className="avatar-circle" style={{ background: a.color || '#1a73e8' }}>{a.avatar || (a.patient ? a.patient.substring(0, 2).toUpperCase() : 'XX')}</div>
                      <span className="patient-name">{a.patient}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-primary)' }}>{a.doctor}</td>
                  <td style={{ color: 'var(--text-primary)' }}>{a.department}</td>
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{a.date}</span><br />
                    <span style={{ fontSize: '12px', color: 'var(--text-3)' }}>{a.time}</span>
                  </td>
                  <td><span className="badge badge-gray">{a.type}</span></td>
                  <td>{statusBadge(a.status)}</td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn" title="View" onClick={() => setViewItem(a)}><Eye size={14} /></button>
                      <button className="action-btn" title="Edit" onClick={() => openEditModal(a)}><Edit2 size={14} /></button>
                      <button className="action-btn delete" title="Delete" onClick={() => handleDelete(a.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAppts.length === 0 && (
                <tr><td colSpan="7"><div className="empty-state"><div className="empty-state-icon">📅</div><div className="empty-state-text">No appointments found</div></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewItem && (
        <div className="modal-overlay" onClick={() => setViewItem(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Appointment Details</span>
              <button className="modal-close" onClick={() => setViewItem(null)}><X size={16} /></button>
            </div>
            <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
              {[['Patient', viewItem.patient], ['Doctor', viewItem.doctor], ['Department', viewItem.department], ['Date', viewItem.date], ['Time', viewItem.time], ['Type', viewItem.type], ['Status', viewItem.status]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '4px' }}>{label}</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-h)' }}>{val || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Appointment' : 'Schedule New Appointment'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Patient Name</label>
              <input required type="text" value={formData.patient} onChange={e => setFormData({ ...formData, patient: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Doctor</label>
              <input required type="text" value={formData.doctor} onChange={e => setFormData({ ...formData, doctor: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Department</label>
              <select value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                <option>Cardiology</option><option>Neurology</option><option>Endocrinology</option><option>Pulmonology</option><option>Orthopedics</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Type</label>
              <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                <option>Consultation</option><option>Follow-up</option><option>Emergency</option><option>Surgery</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Date</label>
              <input required type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Time</label>
              <input required type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Status</label>
            <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
              <option>Confirmed</option><option>Pending</option><option>Cancelled</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
            <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Schedule Appointment'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Appointments;
