import { Eye, Edit2, Trash2 } from 'lucide-react';

const PatientTable = ({ patients }) => {
  const statusBadge = (s) => (
    <span className={`badge ${s === 'Active' ? 'badge-green' : 'badge-red'}`}>
      <span className="badge-dot"></span>{s}
    </span>
  );

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Age/Gender</th>
            <th>Department</th>
            <th>Doctor</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>
                <div className="patient-cell">
                  {p.photo ? (
                    <img src={p.photo} alt={p.name} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                  ) : (
                    <div className="avatar-circle" style={{ background: p.color }}>{p.avatar}</div>
                  )}
                  <div>
                    <div className="patient-name">{p.name}</div>
                    <div className="patient-id">{p.id}</div>
                  </div>
                </div>
              </td>
              <td>{p.age} / {p.gender}</td>
              <td>{p.department}</td>
              <td style={{ color: 'var(--text-secondary)' }}>{p.doctor}</td>
              <td>{statusBadge(p.status)}</td>
              <td>
                <div className="action-btns">
                  <button className="action-btn"><Eye size={14} /></button>
                  <button className="action-btn"><Edit2 size={14} /></button>
                  <button className="action-btn delete"><Trash2 size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
