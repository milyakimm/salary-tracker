import React from 'react';
import { Search } from 'lucide-react';

interface TransactionSearchProps {
  value: string;
  onChange: (val: string) => void;
}

export const TransactionSearch: React.FC<TransactionSearchProps> = ({ value, onChange }) => {
  return (
    <div style={{ position: 'relative', width: '100%', marginBottom: '1.25rem' }}>
      <Search
        size={18}
        style={{
          position: 'absolute',
          left: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)',
          pointerEvents: 'none',
        }}
      />
      <input
        type="text"
        className="input"
        placeholder="Поиск по описанию или комментарию..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ paddingLeft: '2.75rem' }}
      />
    </div>
  );
};
