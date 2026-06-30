import React from 'react';
import { Input } from './Input';

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onChange: (start: string, end: string) => void;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startDate,
  endDate,
  onChange,
}) => {
  return (
    <div style={{ display: 'flex', gap: '1rem', width: '100%', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <Input
          type="date"
          label="Начало периода"
          value={startDate}
          onChange={(e) => onChange(e.target.value, endDate)}
        />
      </div>
      <div style={{ flex: 1 }}>
        <Input
          type="date"
          label="Конец периода"
          value={endDate}
          onChange={(e) => onChange(startDate, e.target.value)}
        />
      </div>
    </div>
  );
};
