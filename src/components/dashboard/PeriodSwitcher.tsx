import React from 'react';
import { PeriodRange, PeriodPreset } from '../../types/common';
import { getPeriodRange } from '../../utils/dateUtils';
import { DateRangePicker } from '../common/DateRangePicker';
import { Calendar } from 'lucide-react';

interface PeriodSwitcherProps {
  value: PeriodRange;
  onChange: (p: PeriodRange) => void;
}

export const PeriodSwitcher: React.FC<PeriodSwitcherProps> = ({ value, onChange }) => {
  const handlePresetChange = (preset: PeriodPreset) => {
    if (preset === 'custom') {
      onChange({
        preset: 'custom',
        startDate: value.startDate,
        endDate: value.endDate,
      });
    } else {
      onChange(getPeriodRange(preset));
    }
  };

  const handleCustomDateChange = (start: string, end: string) => {
    onChange({
      preset: 'custom',
      startDate: start,
      endDate: end,
    });
  };

  const presets: { value: PeriodPreset; label: string }[] = [
    { value: 'currentMonth', label: 'Этот месяц' },
    { value: 'lastMonth', label: 'Прошлый месяц' },
    { value: 'currentYear', label: 'Этот год' },
    { value: 'custom', label: 'Выбрать даты' },
  ];

  return (
    <div style={{ marginBottom: '1.5rem', width: '100%' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {presets.map((preset) => (
          <button
            key={preset.value}
            className={`btn btn-sm ${value.preset === preset.value ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handlePresetChange(preset.value)}
            style={{ borderRadius: '9999px', padding: '0.5rem 1rem' }}
          >
            {preset.value === 'custom' && <Calendar size={14} style={{ marginRight: '4px' }} />}
            {preset.label}
          </button>
        ))}
      </div>
      
      {value.preset === 'custom' && (
        <div className="card" style={{ padding: '1rem', marginTop: '0.75rem', width: '100%' }}>
          <DateRangePicker
            startDate={value.startDate}
            endDate={value.endDate}
            onChange={handleCustomDateChange}
          />
        </div>
      )}
    </div>
  );
};
