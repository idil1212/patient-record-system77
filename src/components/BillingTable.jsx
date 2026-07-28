import { Eye, Printer, Edit2 } from 'lucide-react';

const BillingTable = ({ invoices }) => {
  const statusBadge = (status) => {
    const map = { 'Paid': 'badge-green', 'Partial': 'badge-amber', 'Overdue': 'badge-red' };
    return <span className={`badge ${map[status]}`}><span className="badge-dot"></span>{status}</span>;
  };

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Patient</th>
            <th>Services</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(b => (
            <tr key={b.id}>
              <td style={{ fontWeight: 700, color: 'var(--blue)' }}>{b.id}</td>
              <td>
                <div className="patient-cell">
                  <div className="avatar-circle" style={{ background: b.color || '#1a73e8' }}>{b.avatar || (b.patient ? b.patient.substring(0,2).toUpperCase() : 'XX')}</div>
                  <span className="patient-name">{b.patient}</span>
                </div>
              </td>
              <td style={{ color: 'var(--text-secondary)' }}>{b.services || 'General Consultation'}</td>
              <td style={{ color: 'var(--text-secondary)' }}>{b.date}</td>
              <td style={{ fontWeight: 600 }}>${Number(b.amount || b.total || 0).toLocaleString()}</td>
              <td>{statusBadge(b.status)}</td>
              <td>
                <div className="action-btns">
                  <button className="action-btn"><Eye size={14} /></button>
                  <button className="action-btn"><Printer size={14} /></button>
                  <button className="action-btn"><Edit2 size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BillingTable;
