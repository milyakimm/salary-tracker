import React from 'react';

interface ReportPeriodSelectorProps {
  value: number; // months count
  onChange: (months: number) => void;
}

export const ReportPeriodSelector: React.FC<ReportPeriodSelectorProps> = ({ value, onChange }) => {
  const options = [
    { value: 6, label: 'Последние 6 мес.' },
    { value: 12, label: 'Последние 12 мес.' },
    { value: 24, label: 'Последние 24 мес.' },
  ];

  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
      {options.map((opt) => (
        <button
          key={opt.value}
          className={`btn btn-sm ${value === opt.value ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onChange(opt.value)}
          style={{ borderRadius: '9999px', padding: '0.5rem 1.25rem' }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
