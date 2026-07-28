import { useState } from 'react';
import { Eye, Pill, Printer, Edit2, Trash2, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import Modal from '../components/Modal';

const Prescriptions = () => {
  const { prescriptions, addPrescription, updatePrescription, deletePrescription } = useData();
  const [filter, setFilter] = useState('all');
  const [viewItem, setViewItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    patient: '', doctor: '', medications: '', duration: '', refills: '', status: 'Active'
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ patient: '', doctor: '', medications: '', duration: '', refills: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const openEditModal = (r) => {
    setEditingId(r.id);
    setFormData({
      patient: r.patient || '',
      doctor: r.doctor || '',
      medications: typeof r.medications === 'string' ? r.medications : (r.medications || []).join(', '),
      duration: r.duration || '',
      refills: r.refills || '',
      status: r.status || 'Active'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Ma hubtaa inaad tirtirto daawayntan?')) {
      await deletePrescription(id);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updatePrescription(editingId, {
        ...formData,
        date: new Date().toISOString().split('T')[0]
      });
    } else {
      await addPrescription({
        ...formData,
        medications: formData.medications,
        date: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(false);
  };

  const filtered = filter === 'all' ? prescriptions : prescriptions.filter(r => r.status === filter);

  const getMeds = (r) => {
    if (typeof r.medications === 'string') return r.medications.split(',').map(m => m.trim()).filter(Boolean);
    return r.medications || [];
  };

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">Prescriptions</h1>
          <p className="page-subtitle">Manage patient prescriptions and medications</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div className="filter-tabs" style={{ marginBottom: 0 }}>
            {['all', 'Active', 'Expired'].map(f => (
              <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f}
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={openAddModal}>+ New RX</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: '20px' }}>
        {filtered.map(r => (
          <div key={r.id} className="card" style={{ padding: '22px', transition: 'transform 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Pill color="var(--primary)" size={18} />
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-h)' }}>{r.rxId || r.id}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-2)', marginTop: '2px' }}>{r.patient}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className={`badge ${r.status === 'Active' ? 'badge-green' : 'badge-red'}`}>
                  <span className="badge-dot"></span>{r.status}
                </span>
                <div className="action-btns">
                  <button className="action-btn" title="View" onClick={() => setViewItem(r)}><Eye size={14} /></button>
                  <button className="action-btn" title="Edit" onClick={() => openEditModal(r)}><Edit2 size={14} /></button>
                  <button className="action-btn delete" title="Delete" onClick={() => handleDelete(r.id)}><Trash2 size={14} /></button>
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '14px 0' }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Doctor</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-h)' }}>{r.doctor}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Date Issued</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-h)' }}>{r.date || r.dateIssued}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Duration</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-h)' }}>{r.duration}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase' }}>Refills</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-h)' }}>{r.refills}</span>
              </div>
            </div>

            <div style={{ fontSize: '11.5px', color: 'var(--text-3)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px' }}>Medications</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {getMeds(r).map((m, i) => (
                <span key={i} style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state"><div className="empty-state-icon">💊</div><div className="empty-state-text">No prescriptions found</div></div>
        )}
      </div>

      {/* View Modal */}
      {viewItem && (
        <div className="modal-overlay" onClick={() => setViewItem(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Prescription — {viewItem.rxId || viewItem.id}</span>
              <button className="modal-close" onClick={() => setViewItem(null)}><X size={16} /></button>
            </div>
            <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
              {[['Patient', viewItem.patient], ['Doctor', viewItem.doctor], ['Date', viewItem.date || viewItem.dateIssued], ['Duration', viewItem.duration], ['Refills', viewItem.refills], ['Status', viewItem.status]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '4px' }}>{label}</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-h)' }}>{val || '—'}</div>
                </div>
              ))}
              <div style={{ gridColumn: '1/-1' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '8px' }}>Medications</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {getMeds(viewItem).map((m, i) => (
                    <span key={i} style={{ background: 'var(--primary-light)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Prescription' : 'New Prescription'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Patient Name</label>
            <input required type="text" value={formData.patient} onChange={e => setFormData({...formData, patient: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Doctor Name</label>
            <input required type="text" value={formData.doctor} onChange={e => setFormData({...formData, doctor: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Medications (comma separated)</label>
            <input required type="text" placeholder="e.g. Amoxicillin 500mg, Ibuprofen 200mg" value={formData.medications} onChange={e => setFormData({...formData, medications: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Duration</label>
              <input required type="text" placeholder="e.g. 7 Days" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Refills</label>
              <input required type="number" placeholder="0" value={formData.refills} onChange={e => setFormData({...formData, refills: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Status</label>
            <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
              <option>Active</option><option>Expired</option>
            </select>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
            <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Issue RX'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Prescriptions;
