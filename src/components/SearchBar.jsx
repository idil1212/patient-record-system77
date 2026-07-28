import { Search } from 'lucide-react';

const SearchBar = ({ placeholder, value, onChange }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--card-bg)', borderRadius: 'var(--radius-sm)', padding: '9px 14px', border: '1px solid var(--border)', flex: 1 }}>
      <Search size={16} color="var(--text-muted)" />
      <input 
        type="text" 
        placeholder={placeholder || "Search..."} 
        value={value} 
        onChange={onChange} 
        style={{ background: 'none', border: 'none', fontSize: '13.5px', color: 'var(--text-primary)', width: '100%', outline: 'none' }} 
      />
    </div>
  );
};

export default SearchBar;
