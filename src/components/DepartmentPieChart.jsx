import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Cardiology', value: 28, color: '#1a73e8' },
  { name: 'Endocrinology', value: 18, color: '#7c3aed' },
  { name: 'Pulmonology', value: 15, color: '#22c55e' },
  { name: 'Neurology', value: 12, color: '#f59e0b' },
  { name: 'Orthopedics', value: 10, color: '#ef4444' },
  { name: 'Others', value: 17, color: '#0891b2' },
];

const DepartmentPieChart = () => {
  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <div style={{ width: 160, height: 160, flexShrink: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={55} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {data.map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }}></span>
              {item.name}
            </span>
            <span style={{ fontWeight: 700 }}>{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DepartmentPieChart;
