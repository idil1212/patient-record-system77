import { Eye, Edit2, Trash2 } from 'lucide-react';

const UserTable = ({ users }) => {
  const roleBadge = (r) => {
    const map = {
      'Doctor': 'badge-blue', 'Nurse': 'badge-teal', 'Admin': 'badge-purple',
      'Receptionist': 'badge-amber', 'Patient': 'badge-gray'
    };
    return <span className={`badge ${map[r]}`}>{r}</span>;
  };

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
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>
                <div className="patient-cell">
                  <div className="avatar-circle" style={{ background: u.color }}>{u.initials}</div>
                  <div>
                    <div className="patient-name">{u.name}</div>
                    <div className="patient-id">{u.id}</div>
                  </div>
                </div>
              </td>
              <td style={{ color: 'var(--text-secondary)' }}>{u.email}</td>
              <td>{roleBadge(u.role)}</td>
              <td>{statusBadge(u.status)}</td>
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

export default UserTable;
