import React from 'react';
import { RecurrenceRule } from '../../types/common';
import { Repeat } from 'lucide-react';

interface RecurringBadgeProps {
  rule?: RecurrenceRule;
}

export const RecurringBadge: React.FC<RecurringBadgeProps> = ({ rule }) => {
  if (!rule) return null;

  const frequencyLabels: Record<string, string> = {
    weekly: 'Еженедельно',
    monthly: 'Ежемесячно',
    yearly: 'Ежегодно',
  };

  const getDayText = () => {
    if (rule.frequency === 'weekly') {
      const weekdays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
      const day = weekdays[rule.dayOfPeriod - 1] || `${rule.dayOfPeriod}-й день`;
      return ` · ${day}`;
    }
    if (rule.frequency === 'monthly') {
      return ` · ${rule.dayOfPeriod} число`;
    }
    return '';
  };

  const text = `${frequencyLabels[rule.frequency] || 'Регулярно'}${getDayText()}`;

  return (
    <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', textTransform: 'none', fontSize: '0.75rem' }} title={text}>
      <Repeat size={12} />
      <span>{text}</span>
    </span>
  );
};
