import { useState } from 'react';
import { Droplet, Plus, Edit2, AlertCircle } from 'lucide-react';
import Modal from '../components/Modal';

const BloodBank = () => {
  const [bloodData, setBloodData] = useState([
    { id: 1, type: 'A+', bags: 45, status: 'Good', lastUpdated: '2026-07-20' },
    { id: 2, type: 'O+', bags: 60, status: 'Good', lastUpdated: '2026-07-21' },
    { id: 3, type: 'B+', bags: 20, status: 'Low', lastUpdated: '2026-07-19' },
    { id: 4, type: 'AB+', bags: 15, status: 'Low', lastUpdated: '2026-07-20' },
    { id: 5, type: 'A-', bags: 12, status: 'Critical', lastUpdated: '2026-07-22' },
    { id: 6, type: 'O-', bags: 8, status: 'Critical', lastUpdated: '2026-07-22' },
    { id: 7, type: 'B-', bags: 5, status: 'Critical', lastUpdated: '2026-07-21' },
    { id: 8, type: 'AB-', bags: 2, status: 'Critical', lastUpdated: '2026-07-22' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ type: 'A+', bags: '' });

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ type: 'A+', bags: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (blood) => {
    setEditingId(blood.id);
    setFormData({ type: blood.type, bags: blood.bags.toString() });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bagsCount = parseInt(formData.bags) || 0;
    let newStatus = 'Good';
    if (bagsCount <= 5) newStatus = 'Critical';
    else if (bagsCount <= 20) newStatus = 'Low';

    if (editingId) {
      setBloodData(prev => prev.map(b => b.id === editingId ? {
        ...b,
        type: formData.type,
        bags: bagsCount,
        status: newStatus,
        lastUpdated: new Date().toISOString().split('T')[0]
      } : b));
    } else {
      setBloodData(prev => [...prev, {
        id: Date.now(),
        type: formData.type,
        bags: bagsCount,
        status: newStatus,
        lastUpdated: new Date().toISOString().split('T')[0]
      }]);
    }
    setIsModalOpen(false);
  };

  const totalBags = bloodData.reduce((sum, item) => sum + item.bags, 0);
  const criticalCount = bloodData.filter(b => b.status === 'Critical').length;

  return (
    <div>
      <div className="page-header-row" style={{ marginBottom: '24px' }}>
        <div className="page-header">
          <h1 className="page-title">Blood Bank Management</h1>
          <p className="page-subtitle">Track and manage hospital blood inventory</p>
        </div>
        <button className="btn-primary" onClick={openAddModal} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={16} /> Add Blood Bags
        </button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', background: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '12px' }}>
            <Droplet size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)' }}>Total Blood Bags</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-h)' }}>{totalBags}</div>
          </div>
        </div>
        <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '12px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: '12px' }}>
            <AlertCircle size={24} />
          </div>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-3)' }}>Critical Types</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--text-h)' }}>{criticalCount}</div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {bloodData.map(blood => (
          <div key={blood.id} className="card" style={{ padding: '24px', borderTop: `4px solid ${blood.status === 'Critical' ? '#ef4444' : blood.status === 'Low' ? '#f59e0b' : '#10b981'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ 
                  width: '48px', height: '48px', borderRadius: '50%', 
                  background: 'rgba(239,68,68,0.1)', color: '#ef4444', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px', fontWeight: 800
                }}>
                  {blood.type}
                </div>
              </div>
              <button onClick={() => openEditModal(blood)} style={{ background: 'transparent', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}>
                <Edit2 size={16} />
              </button>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginBottom: '16px' }}>
              <span style={{ fontSize: '36px', fontWeight: 800, color: 'var(--text-h)', lineHeight: 1 }}>{blood.bags}</span>
              <span style={{ fontSize: '14px', color: 'var(--text-3)', paddingBottom: '4px' }}>Bags Available</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <span style={{ 
                padding: '4px 10px', borderRadius: '20px', fontWeight: 600,
                background: blood.status === 'Critical' ? 'rgba(239,68,68,0.1)' : blood.status === 'Low' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
                color: blood.status === 'Critical' ? '#ef4444' : blood.status === 'Low' ? '#f59e0b' : '#10b981'
              }}>
                {blood.status} Status
              </span>
              <span style={{ color: 'var(--text-3)' }}>Updated: {blood.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Blood Inventory' : 'Add Blood Bags'}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Blood Type</label>
            <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}>
              <option>A+</option><option>O+</option><option>B+</option><option>AB+</option>
              <option>A-</option><option>O-</option><option>B-</option><option>AB-</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Number of Bags</label>
            <input required type="number" min="0" value={formData.bags} onChange={e => setFormData({...formData, bags: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-outline">Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default BloodBank;
