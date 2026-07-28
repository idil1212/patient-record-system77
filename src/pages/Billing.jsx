import { useState } from 'react';
import { Eye, Printer, Edit2, CheckCircle, Clock, AlertTriangle, FileText, Trash2, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import StatCard from '../components/StatCard';
import Modal from '../components/Modal';

const Billing = () => {
  const { billing, addInvoice, updateInvoice, deleteInvoice } = useData();
  const [filter, setFilter] = useState('all');
  const [viewItem, setViewItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    patient: '', services: '', total: '', paid: '', status: 'Unpaid', method: 'Cash'
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ patient: '', services: '', total: '', paid: '0', status: 'Unpaid', method: 'Cash' });
    setIsModalOpen(true);
  };

  const openEditModal = (b) => {
    setEditingId(b.id);
    setFormData({
      patient: b.patient || '', services: b.services || '',
      total: b.amount || b.total || '', paid: b.paid || '0',
      status: b.status || 'Unpaid', method: b.method || 'Cash'
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Ma hubtaa inaad tirtirto invoice-kan?')) {
      await deleteInvoice(id);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateInvoice(editingId, {
        ...formData,
        amount: Number(formData.total),
        paid: Number(formData.paid),
      });
    } else {
      const initials = formData.patient.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase() || 'XX';
      await addInvoice({
        ...formData,
        total: Number(formData.total),
        paid: Number(formData.paid),
        date: new Date().toISOString().split('T')[0],
        avatar: initials,
        color: '#1a73e8'
      });
    }
    setIsModalOpen(false);
  };

  const filtered = filter === 'all' ? billing : billing.filter(b => b.status === filter);

  const statusBadge = (status) => {
    const map = { 'Paid': 'badge-green', 'Partial': 'badge-amber', 'Overdue': 'badge-red', 'Unpaid': 'badge-red' };
    return <span className={`badge ${map[status] || 'badge-gray'}`}><span className="badge-dot"></span>{status}</span>;
  };

  return (
    <div>
      <div className="page-header-row">
        <div className="page-header">
          <h1 className="page-title">Billing</h1>
          <p className="page-subtitle">Manage invoices and payment records</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div className="filter-tabs" style={{ marginBottom: 0 }}>
            {['all', 'Paid', 'Partial', 'Overdue'].map(f => (
              <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'all' ? 'All' : f}
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={openAddModal}>+ New Invoice</button>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '20px' }}>
        <StatCard icon={<CheckCircle size={22} color="#16a34a" />} iconBg="#dcfce7" value="$13,070" label="Total Collected" />
        <StatCard icon={<Clock size={22} color="#d97706" />} iconBg="#fef3c7" value="$1,150" label="Pending Payments" />
        <StatCard icon={<AlertTriangle size={22} color="#dc2626" />} iconBg="#fee2e2" value="$920" label="Overdue Amount" />
        <StatCard icon={<FileText size={22} color="#1a73e8" />} iconBg="#dbeafe" value={billing.length.toString()} label="Total Invoices" />
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Invoice ID</th><th>Patient</th><th>Services</th><th>Date</th>
                <th>Total</th><th>Paid</th><th>Status</th><th>Method</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{b.id}</td>
                  <td>
                    <div className="patient-cell">
                      <div className="avatar-circle" style={{ background: b.color || '#1a73e8' }}>{b.avatar || (b.patient ? b.patient.substring(0,2).toUpperCase() : 'XX')}</div>
                      <span className="patient-name">{b.patient}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-primary)', maxWidth: '160px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={b.services || 'General Consultation'}>
                    {b.services || 'General Consultation'}
                  </td>
                  <td style={{ color: 'var(--text-primary)' }}>{b.date}</td>
                  <td style={{ fontWeight: 600 }}>${Number(b.amount || b.total || 0).toLocaleString()}</td>
                  <td style={{ fontWeight: 600, color: b.status === 'Paid' ? 'var(--green)' : b.status === 'Partial' ? 'var(--amber)' : 'var(--red)' }}>
                    ${Number(b.paid || (b.status === 'Paid' ? (b.amount || b.total || 0) : 0)).toLocaleString()}
                  </td>
                  <td>{statusBadge(b.status)}</td>
                  <td><span className="badge badge-gray">{b.method || 'Cash'}</span></td>
                  <td>
                    <div className="action-btns">
                      <button className="action-btn" title="View" onClick={() => setViewItem(b)}><Eye size={14} /></button>
                      <button className="action-btn" title="Edit" onClick={() => openEditModal(b)}><Edit2 size={14} /></button>
                      <button className="action-btn delete" title="Delete" onClick={() => handleDelete(b.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewItem && (
        <div className="modal-overlay" onClick={() => setViewItem(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Invoice Details — {viewItem.id}</span>
              <button className="modal-close" onClick={() => setViewItem(null)}><X size={16} /></button>
            </div>
            <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
              {[['Patient', viewItem.patient], ['Services', viewItem.services || 'General Consultation'], ['Date', viewItem.date], ['Total', `$${Number(viewItem.amount || viewItem.total || 0).toLocaleString()}`], ['Paid', `$${Number(viewItem.paid || 0).toLocaleString()}`], ['Status', viewItem.status], ['Method', viewItem.method || 'Cash']].map(([label, val]) => (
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Invoice' : 'New Invoice'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Patient Name</label>
            <input required type="text" value={formData.patient} onChange={e => setFormData({...formData, patient: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Services Provided</label>
            <input required type="text" placeholder="e.g. Consultation, Blood Test" value={formData.services} onChange={e => setFormData({...formData, services: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Total Amount ($)</label>
              <input required type="number" min="0" value={formData.total} onChange={e => setFormData({...formData, total: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Amount Paid ($)</label>
              <input required type="number" min="0" value={formData.paid} onChange={e => setFormData({...formData, paid: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Payment Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                <option>Paid</option><option>Partial</option><option>Overdue</option><option>Unpaid</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Payment Method</label>
              <select value={formData.method} onChange={e => setFormData({...formData, method: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
                <option>Cash</option><option>Credit Card</option><option>Insurance</option><option>Mobile Money</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
            <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Generate Invoice'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Billing;
