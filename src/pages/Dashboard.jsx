import { Users, Calendar as CalendarIcon, FileText, ArrowUpRight, ArrowDownRight, Droplet, Search, Filter } from 'lucide-react';
import { useData } from '../context/DataContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const visitorData = [
  { name: '1 JUL', visitors: 1000, patients: 300 },
  { name: '3', visitors: 2000, patients: 400 },
  { name: '5', visitors: 1500, patients: 500 },
  { name: '7', visitors: 2500, patients: 450 },
  { name: '9', visitors: 2200, patients: 550 },
  { name: '11', visitors: 5000, patients: 1200 },
  { name: '13', visitors: 4500, patients: 1100 },
  { name: '15', visitors: 6000, patients: 1500 },
  { name: '17', visitors: 7000, patients: 1800 },
  { name: '19', visitors: 12000, patients: 2000 },
  { name: '23', visitors: 11000, patients: 2500 },
  { name: '26', visitors: 18000, patients: 3000 },
  { name: '29', visitors: 21000, patients: 3200 },
  { name: '31', visitors: 28000, patients: 4000 },
];

const bloodBankData = [
  { type: 'A+', count: 45, status: 'Good' },
  { type: 'O+', count: 60, status: 'Good' },
  { type: 'B+', count: 20, status: 'Low' },
  { type: 'AB+', count: 15, status: 'Low' },
  { type: 'A-', count: 12, status: 'Critical' },
  { type: 'O-', count: 8, status: 'Critical' },
  { type: 'B-', count: 5, status: 'Critical' },
  { type: 'AB-', count: 2, status: 'Critical' },
];

const Dashboard = () => {
  const { patients, appointments } = useData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '30px' }}>
      
      {/* ── HEADER ── */}
      <div style={{ marginBottom: '10px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)' }}>Welcome back, Richard</h1>
        <p style={{ color: 'var(--text-3)', fontSize: '13px' }}>Track, manage and forecast your patient reports and data.</p>
      </div>

      {/* ── TOP STATS CARDS ── */}
      <div className="dashboard-top-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        
        {/* Total Patients */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
              <div style={{ padding: '8px', background: 'rgba(139,92,246,0.1)', color: '#8b5cf6', borderRadius: '8px' }}><Users size={18} /></div>
              Total Patients
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-h)', marginBottom: '8px' }}>2,420</div>
              <div style={{ fontSize: '12px', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', fontWeight: 600 }}><ArrowUpRight size={14} /> 47%</span> From last month
              </div>
            </div>
            {/* Mini Chart Placeholder */}
            <div style={{ width: '80px', height: '40px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              <div style={{ width: '15%', height: '40%', background: '#e2e8f0', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '60%', background: '#e2e8f0', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '100%', background: '#3b82f6', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '80%', background: '#93c5fd', borderRadius: '2px' }}></div>
            </div>
          </div>
        </div>

        {/* New Appointments */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
              <div style={{ padding: '8px', background: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '8px' }}><CalendarIcon size={18} /></div>
              New Appointments
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-h)', marginBottom: '8px' }}>226</div>
              <div style={{ fontSize: '12px', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', fontWeight: 600 }}><ArrowDownRight size={14} /> 10%</span> From last month
              </div>
            </div>
            {/* Mini Chart Placeholder */}
            <div style={{ width: '80px', height: '40px' }}>
              <svg viewBox="0 0 100 40" style={{ width: '100%', height: '100%', stroke: '#3b82f6', strokeWidth: 3, fill: 'none' }}>
                <path d="M 0 30 Q 20 10 40 25 T 80 5 T 100 15" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pending Reports */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: 'var(--text)' }}>
              <div style={{ padding: '8px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: '8px' }}><FileText size={18} /></div>
              Pending Reports
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text-h)', marginBottom: '8px' }}>193</div>
              <div style={{ fontSize: '12px', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', fontWeight: 600 }}><ArrowUpRight size={14} /> 25%</span> From last month
              </div>
            </div>
            {/* Mini Chart Placeholder */}
            <div style={{ width: '80px', height: '40px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              <div style={{ width: '15%', height: '50%', background: '#e2e8f0', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '70%', background: '#e2e8f0', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '100%', background: '#f59e0b', borderRadius: '2px' }}></div>
              <div style={{ width: '15%', height: '60%', background: '#e2e8f0', borderRadius: '2px' }}></div>
            </div>
          </div>
        </div>

      </div>

      {/* ── MIDDLE SECTION ── */}
      <div className="dashboard-mid-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        
        {/* Visitors Statistics */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '16px', fontWeight: 700, color: 'var(--text-h)' }}>
              <div style={{ padding: '6px', background: '#fff3cd', color: '#d97706', borderRadius: '6px' }}><Users size={16} /></div>
              Visitors Statistics
            </div>
            <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '12px' }}>
              <option>Last 30 days</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '4px' }}>Total Visitors</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                42,345 <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 600 }}>47% ↑</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '4px' }}>Total Patients</div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-h)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                2,345 <span style={{ fontSize: '11px', color: '#ef4444', fontWeight: 600 }}>10% ↓</span>
              </div>
            </div>
          </div>

          <div style={{ height: '240px', width: '100%', marginLeft: '-20px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} tickFormatter={(val) => `${val/1000}K`} />
                <Tooltip />
                <Line type="monotone" dataKey="visitors" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Blood Bank & Dark Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Blood Bank / Blood Types */}
          <div className="card" style={{ padding: '24px', flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: 700, color: 'var(--text-h)', marginBottom: '16px' }}>
              <div style={{ padding: '6px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: '6px' }}><Droplet size={16} fill="#ef4444" /></div>
              Blood Bank Inventory
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {bloodBankData.map(b => (
                <div key={b.type} style={{ textAlign: 'center', padding: '10px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: b.status === 'Critical' ? '#ef4444' : b.status === 'Low' ? '#f59e0b' : '#3b82f6' }}>{b.type}</div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>{b.count}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-3)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Units Available: <strong style={{ color: 'var(--text-h)' }}>170</strong></span>
              <span style={{ color: '#ef4444' }}>Urgent: O-, AB-</span>
            </div>
          </div>

          {/* Kidney Damage Patient (Dark Card from Image) */}
          <div className="card" style={{ background: '#1e293b', color: '#fff', padding: '24px', flex: 1, position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: 700, marginBottom: '20px', zIndex: 2, position: 'relative' }}>
              <div style={{ padding: '6px', background: 'rgba(255,255,255,0.1)', color: '#93c5fd', borderRadius: '6px' }}><Users size={16} /></div>
              Kidney Damage Patient
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', zIndex: 2, position: 'relative' }}>
              <div>
                <div style={{ fontSize: '28px', fontWeight: 800, marginBottom: '4px' }}>3672</div>
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>Patients has<br/>been admitted</div>
              </div>
              <div style={{ padding: '4px 8px', background: 'rgba(239,68,68,0.2)', color: '#fca5a5', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>
                10% ↓
              </div>
            </div>
            {/* Background Bar Chart Representation */}
            <div style={{ position: 'absolute', bottom: '-10px', left: 0, right: 0, height: '60px', display: 'flex', alignItems: 'flex-end', gap: '4px', opacity: 0.5, padding: '0 20px' }}>
              {[3,5,8,12,18,25,32,40,30,22,15,10,6,4].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: '#3b82f6', borderRadius: '2px' }}></div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── BOTTOM SECTION ── */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '8px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderRadius: '8px' }}><Droplet size={18} fill="#ef4444" /></div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-h)' }}>Recent Patient Appointment</div>
              <div style={{ fontSize: '12px', color: 'var(--text-3)' }}>Keep track of patient data and others information.</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }}>
              <Search size={14} color="var(--text-3)" />
              <input type="text" placeholder="Search patient..." style={{ border: 'none', outline: 'none', background: 'transparent' }} />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px', background: 'transparent', cursor: 'pointer', fontWeight: 600 }}>
              <Filter size={14} /> Filters
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'var(--text-3)', fontSize: '12px', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '12px', fontWeight: 600 }}>Serial Number ↓</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Date</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Patient Name</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Assign To Doctor</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Room</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '12px', fontWeight: 600 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((apt, i) => (
                <tr key={apt.id} style={{ borderBottom: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-primary)' }}>
                  <td style={{ padding: '16px 12px', fontWeight: 600 }}>#{String(850 + i).padStart(4, '0')}</td>
                  <td style={{ padding: '16px 12px', color: 'var(--text-2)' }}>{apt.date}</td>
                  <td style={{ padding: '16px 12px', fontWeight: 600 }}>{apt.patient}</td>
                  <td style={{ padding: '16px 12px', color: 'var(--text-2)' }}>{apt.doctor}</td>
                  <td style={{ padding: '16px 12px', fontWeight: 600 }}>RM-{101 + i}</td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: 600, background: apt.status === 'Completed' ? '#dcfce7' : '#fef3c7', color: apt.status === 'Completed' ? '#16a34a' : '#d97706' }}>
                      {apt.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <button style={{ color: '#3b82f6', background: 'transparent', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
