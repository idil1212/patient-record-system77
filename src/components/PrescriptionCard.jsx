import { Pill, Printer, Edit2, Trash2 } from 'lucide-react';

const PrescriptionCard = ({ rx }) => {
  return (
    <div className="card" style={{ padding: '22px', transition: 'transform 0.2s' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Pill color="var(--blue)" size={18} />
          <div>
            <div style={{ fontSize: '15px', fontWeight: 700 }}>{rx.id}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>{rx.patient}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`badge ${rx.status === 'Active' ? 'badge-green' : 'badge-red'}`}>
            <span className="badge-dot"></span>{rx.status}
          </span>
          <div className="action-btns">
            <button className="action-btn"><Printer size={14} /></button>
            <button className="action-btn"><Edit2 size={14} /></button>
            <button className="action-btn delete"><Trash2 size={14} /></button>
          </div>
        </div>
      </div>
      
      <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '14px 0' }} />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase' }}>Doctor</span><span style={{ fontSize: '13px', fontWeight: 600 }}>{rx.doctor}</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}><span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase' }}>Date Issued</span><span style={{ fontSize: '13px', fontWeight: 600 }}>{rx.dateIssued}</span></div>
      </div>
      
      <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px' }}>Medications</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {rx.medications.map((m, i) => (
          <span key={i} style={{ background: 'var(--blue-light)', color: 'var(--blue)', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 500 }}>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PrescriptionCard;
