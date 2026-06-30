import React from 'react';
import { useForm } from 'react-hook-form';
import { IncomeSource, IncomeEntry } from '../../types/income';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

interface IncomeEntryFormProps {
  sources: IncomeSource[];
  initialValues?: IncomeEntry;
  onSubmit: (data: { sourceId: string; amount: number; date: string; comment?: string }) => void;
  onCancel: () => void;
}

export const IncomeEntryForm: React.FC<IncomeEntryFormProps> = ({
  sources,
  initialValues,
  onSubmit,
  onCancel,
}) => {
  const activeSources = sources.filter(s => !s.archived || (initialValues && s.id === initialValues.sourceId));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues ? {
      sourceId: initialValues.sourceId,
      amount: initialValues.amount,
      date: initialValues.date,
      comment: initialValues.comment || '',
    } : {
      sourceId: activeSources[0]?.id || '',
      amount: '' as any,
      date: new Date().toISOString().split('T')[0],
      comment: '',
    },
  });

  const onFormSubmit = (values: any) => {
    onSubmit({
      ...values,
      amount: Number(values.amount),
    });
  };

  const sourceOptions = activeSources.map(s => ({
    value: s.id,
    label: s.name + (s.archived ? ' (архивирован)' : ''),
  }));

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      {sourceOptions.length === 0 ? (
        <p style={{ color: 'var(--error)', marginBottom: '1.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
          Нет доступных источников дохода. Пожалуйста, добавьте источник на странице «Доходы» или в настройках.
        </p>
      ) : (
        <Select
          label="Источник дохода"
          options={sourceOptions}
          error={errors.sourceId?.message as string}
          {...register('sourceId', { required: 'Выберите источник' })}
        />
      )}

      <Input
        label="Сумма"
        type="number"
        min="0.01"
        step="any"
        placeholder="например, 5000000"
        error={errors.amount?.message as string}
        {...register('amount', {
          required: 'Введите сумму',
          validate: (val) => Number(val) > 0 || 'Сумма должна быть больше нуля',
        })}
      />

      <Input
        label="Дата поступления"
        type="date"
        error={errors.date?.message as string}
        {...register('date', { required: 'Укажите дату' })}
      />

      <div className="form-group">
        <label className="form-label">Комментарий</label>
        <textarea
          className="textarea"
          rows={3}
          placeholder="например, Премия за II квартал"
          {...register('comment')}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit" variant="primary" disabled={sourceOptions.length === 0}>
          Сохранить
        </Button>
      </div>
    </form>
  );
};
