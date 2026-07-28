import { useState } from 'react';
import { Search, Plus, Package, AlertTriangle, TrendingDown, X, Edit2, Trash2 } from 'lucide-react';

const initialMedications = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Analgesic', stock: 1200, price: 2.50, supplier: 'PharmaCo', expiry: '2027-03-15', status: 'In Stock' },
  { id: 2, name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 340, price: 8.75, supplier: 'MediSupply', expiry: '2026-11-20', status: 'In Stock' },
  { id: 3, name: 'Ibuprofen 400mg', category: 'Anti-inflammatory', stock: 85, price: 3.20, supplier: 'PharmaCo', expiry: '2027-01-10', status: 'Low Stock' },
  { id: 4, name: 'Metformin 500mg', category: 'Antidiabetic', stock: 560, price: 5.40, supplier: 'GlobalMed', expiry: '2027-06-30', status: 'In Stock' },
  { id: 5, name: 'Omeprazole 20mg', category: 'Antacid', stock: 22, price: 6.10, supplier: 'MediSupply', expiry: '2026-08-05', status: 'Low Stock' },
  { id: 6, name: 'Aspirin 100mg', category: 'Analgesic', stock: 0, price: 1.80, supplier: 'PharmaCo', expiry: '2026-09-12', status: 'Out of Stock' },
  { id: 7, name: 'Ciprofloxacin 500mg', category: 'Antibiotic', stock: 410, price: 12.00, supplier: 'GlobalMed', expiry: '2027-04-22', status: 'In Stock' },
  { id: 8, name: 'Loratadine 10mg', category: 'Antihistamine', stock: 195, price: 4.50, supplier: 'PharmaCo', expiry: '2027-08-18', status: 'In Stock' },
  { id: 9, name: 'Diazepam 5mg', category: 'Sedative', stock: 45, price: 9.80, supplier: 'MediSupply', expiry: '2026-12-01', status: 'Low Stock' },
  { id: 10, name: 'Insulin Glargine', category: 'Antidiabetic', stock: 0, price: 45.00, supplier: 'GlobalMed', expiry: '2026-10-15', status: 'Out of Stock' },
];

const Pharmacology = () => {
  const [medications, setMedications] = useState(initialMedications);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingMed, setEditingMed] = useState(null);
  const [form, setForm] = useState({ name: '', category: '', stock: '', price: '', supplier: '', expiry: '' });

  const filters = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];

  const filtered = medications.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || m.status === filter;
    return matchSearch && matchFilter;
  });

  const totalMeds = medications.length;
  const inStock = medications.filter(m => m.status === 'In Stock').length;
  const lowStock = medications.filter(m => m.status === 'Low Stock').length;
  const outOfStock = medications.filter(m => m.status === 'Out of Stock').length;
  const totalValue = medications.reduce((sum, m) => sum + (m.stock * m.price), 0);

  const statusBadge = (status) => {
    const cls = status === 'In Stock' ? 'badge-green' : status === 'Low Stock' ? 'badge-amber' : 'badge-red';
    return <span className={`badge ${cls}`}><span className="badge-dot"></span>{status}</span>;
  };

  const openAddModal = () => {
    setEditingMed(null);
    setForm({ name: '', category: '', stock: '', price: '', supplier: '', expiry: '' });
    setShowModal(true);
  };

  const openEditModal = (med) => {
    setEditingMed(med);
    setForm({ name: med.name, category: med.category, stock: med.stock.toString(), price: med.price.toString(), supplier: med.supplier, expiry: med.expiry });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const stock = parseInt(form.stock) || 0;
    const status = stock === 0 ? 'Out of Stock' : stock < 100 ? 'Low Stock' : 'In Stock';
    if (editingMed) {
      setMedications(prev => prev.map(m => m.id === editingMed.id ? { ...m, ...form, stock, price: parseFloat(form.price) || 0, status } : m));
    } else {
      const newMed = { id: Date.now(), ...form, stock, price: parseFloat(form.price) || 0, status };
      setMedications(prev => [newMed, ...prev]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medication?')) {
      setMedications(prev => prev.filter(m => m.id !== id));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pharmacology</h1>
          <p className="page-subtitle">Manage medications and inventory</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {filters.map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
          <button className="btn-primary" onClick={openAddModal}><Plus size={16} /> Add Medication</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={22} color="var(--primary)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)' }}>{totalMeds}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Medications</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={22} color="var(--green)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)' }}>{inStock}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>In Stock</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={22} color="var(--amber)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)' }}>{lowStock}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Low Stock</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingDown size={22} color="var(--red)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)' }}>{outOfStock}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Out of Stock</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ position: 'relative', maxWidth: '400px' }}>
          <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text" placeholder="Search medications..." value={search} onChange={e => setSearch(e.target.value)}
            className="form-input" style={{ paddingLeft: '40px' }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Medication</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Price</th>
                  <th>Supplier</th>
                  <th>Expiry</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(med => (
                  <tr key={med.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-h)' }}>{med.name}</td>
                    <td>{med.category}</td>
                    <td>
                      <span style={{ fontWeight: 700, color: med.stock === 0 ? 'var(--red)' : med.stock < 100 ? 'var(--amber)' : 'var(--green)' }}>
                        {med.stock.toLocaleString()}
                      </span>
                    </td>
                    <td>${med.price.toFixed(2)}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{med.supplier}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{med.expiry}</td>
                    <td>{statusBadge(med.status)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button onClick={() => openEditModal(med)} style={{ background: 'var(--primary-light)', border: 'none', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600 }}>
                          <Edit2 size={13} /> Edit
                        </button>
                        <button onClick={() => handleDelete(med.id)} style={{ background: 'var(--red-light)', border: 'none', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer', color: 'var(--red)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600 }}>
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No medications found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Inventory Value */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
        <div className="card" style={{ padding: '16px 24px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Inventory Value:</span>
          <span style={{ fontSize: '20px', fontWeight: 800, color: 'var(--green)' }}>${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 2000,
          background: 'rgba(9,14,29,0.65)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'fadeIn 0.2s ease'
        }}>
          <div style={{
            background: 'var(--card)', borderRadius: '20px', padding: '32px',
            width: '500px', maxWidth: '90vw', boxShadow: '0 32px 80px rgba(9,14,29,0.3)',
            border: '1px solid var(--card-border)',
            animation: 'slideUp 0.28s cubic-bezier(0.34,1.56,0.64,1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-h)' }}>
                {editingMed ? 'Edit Medication' : 'Add New Medication'}
              </h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-2)', border: 'none', borderRadius: '10px', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Medication Name</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <input className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Supplier</label>
                  <input className="form-input" value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Stock Quantity</label>
                  <input className="form-input" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Price ($)</label>
                  <input className="form-input" type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input className="form-input" type="date" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} required />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{
                  flex: 1, padding: '13px', borderRadius: '12px', border: '1.5px solid var(--border)',
                  background: 'var(--bg)', fontSize: '14px', fontWeight: 700, color: 'var(--text)', cursor: 'pointer'
                }}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ flex: 1, padding: '13px' }}>
                  {editingMed ? 'Save Changes' : 'Add Medication'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pharmacology;
