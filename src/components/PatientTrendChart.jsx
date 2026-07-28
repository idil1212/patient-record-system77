import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Mon', new: 5, returning: 12 },
  { name: 'Tue', new: 8, returning: 15 },
  { name: 'Wed', new: 3, returning: 9 },
  { name: 'Thu', new: 10, returning: 18 },
  { name: 'Fri', new: 7, returning: 14 },
  { name: 'Sat', new: 2, returning: 6 },
  { name: 'Sun', new: 4, returning: 10 },
];

const PatientTrendChart = () => {
  return (
    <ResponsiveContainer width="100%" height={140}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
        <defs>
          <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1a73e8" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#1a73e8" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorRet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        <Legend verticalAlign="top" height={24} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
        <Area type="monotone" dataKey="new" name="New" stroke="#1a73e8" fillOpacity={1} fill="url(#colorNew)" strokeWidth={2} />
        <Area type="monotone" dataKey="returning" name="Returning" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRet)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default PatientTrendChart;
