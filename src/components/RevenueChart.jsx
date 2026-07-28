import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', revenue: 32000 },
  { name: 'Feb', revenue: 48290 },
  { name: 'Mar', revenue: 41000 },
  { name: 'Apr', revenue: 55000 },
  { name: 'May', revenue: 38000 },
  { name: 'Jun', revenue: 62000 },
  { name: 'Jul', revenue: 49000 },
  { name: 'Aug', revenue: 58000 },
  { name: 'Sep', revenue: 44000 },
  { name: 'Oct', revenue: 67000 },
  { name: 'Nov', revenue: 52000 },
  { name: 'Dec', revenue: 71000 },
];

const RevenueChart = () => {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(val) => '$'+val.toLocaleString()} />
        <Tooltip cursor={{ fill: 'rgba(26,115,232,0.05)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Bar dataKey="revenue" fill="#1a73e8" radius={[4, 4, 0, 0]} barSize={24} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;
