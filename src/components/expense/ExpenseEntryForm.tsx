import React from 'react';
import { useForm } from 'react-hook-form';
import { ExpenseCategory, ExpenseEntry } from '../../types/expense';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

interface ExpenseEntryFormProps {
  categories: ExpenseCategory[];
  initialValues?: ExpenseEntry;
  onSubmit: (data: {
    categoryId: string;
    amount: number;
    date: string;
    description: string;
    comment?: string;
    isRecurring: boolean;
    recurrenceRule?: { frequency: 'monthly' | 'weekly' | 'yearly'; dayOfPeriod: number };
  }) => void;
  onCancel: () => void;
}

export const ExpenseEntryForm: React.FC<ExpenseEntryFormProps> = ({
  categories,
  initialValues,
  onSubmit,
  onCancel,
}) => {
  const activeCategories = categories.filter(c => !c.archived || (initialValues && c.id === initialValues.categoryId));

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues ? {
      categoryId: initialValues.categoryId,
      amount: initialValues.amount,
      date: initialValues.date,
      description: initialValues.description,
      comment: initialValues.comment || '',
      isRecurring: initialValues.isRecurring,
      recurrenceRule: initialValues.recurrenceRule || {
        frequency: 'monthly' as const,
        dayOfPeriod: 1,
      },
    } : {
      categoryId: activeCategories[0]?.id || '',
      amount: '' as any,
      date: new Date().toISOString().split('T')[0],
      description: '',
      comment: '',
      isRecurring: false,
      recurrenceRule: {
        frequency: 'monthly' as const,
        dayOfPeriod: 1,
      },
    },
  });

  const isRecurring = watch('isRecurring');
  const selectedFrequency = watch('recurrenceRule.frequency');

  const onFormSubmit = (values: any) => {
    const formattedData: any = {
      categoryId: values.categoryId,
      amount: Number(values.amount),
      date: values.date,
      description: values.description,
      comment: values.comment || undefined,
      isRecurring: values.isRecurring,
    };

    if (values.isRecurring) {
      formattedData.recurrenceRule = {
        frequency: values.recurrenceRule.frequency,
        dayOfPeriod: Number(values.recurrenceRule.dayOfPeriod),
      };
    }

    onSubmit(formattedData);
  };

  const categoryOptions = activeCategories.map(c => ({
    value: c.id,
    label: c.name + (c.archived ? ' (архивирована)' : ''),
  }));

  const weekdayOptions = [
    { value: 1, label: 'Понедельник' },
    { value: 2, label: 'Вторник' },
    { value: 3, label: 'Среда' },
    { value: 4, label: 'Четверг' },
    { value: 5, label: 'Пятница' },
    { value: 6, label: 'Суббота' },
    { value: 7, label: 'Воскресенье' },
  ];

  return (
    <form onSubmit={handleSubmit(onFormSubmit)}>
      {categoryOptions.length === 0 ? (
        <p style={{ color: 'var(--error)', marginBottom: '1.25rem', fontSize: '0.875rem', fontWeight: 500 }}>
          Нет доступных категорий расходов. Пожалуйста, добавьте категорию на странице «Расходы» или в настройках.
        </p>
      ) : (
        <Select
          label="Категория"
          options={categoryOptions}
          error={errors.categoryId?.message as string}
          {...register('categoryId', { required: 'Выберите категорию' })}
        />
      )}

      <Input
        label="Название операции (описание)"
        placeholder="например, Продукты в Корзинке"
        error={errors.description?.message as string}
        {...register('description', {
          required: 'Введите описание операции',
          maxLength: { value: 100, message: 'Максимум 100 символов' },
        })}
      />

      <Input
        label="Сумма"
        type="number"
        min="0.01"
        step="any"
        placeholder="например, 150000"
        error={errors.amount?.message as string}
        {...register('amount', {
          required: 'Введите сумму',
          validate: (val) => Number(val) > 0 || 'Сумма должна быть больше нуля',
        })}
      />

      <Input
        label="Дата"
        type="date"
        error={errors.date?.message as string}
        {...register('date', { required: 'Укажите дату' })}
      />

      <div className="form-group">
        <label className="checkbox-label" style={{ padding: '0.25rem 0', margin: '0.5rem 0 1.25rem' }}>
          <input
            type="checkbox"
            className="checkbox-input"
            {...register('isRecurring')}
          />
          <span>Регулярный платеж (подписка)</span>
        </label>
      </div>

      {isRecurring && (
        <div style={{
          padding: '1.25rem',
          backgroundColor: 'var(--bg-tertiary)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.25rem',
          border: '1px solid var(--border-color)'
        }}>
          <Select
            label="Периодичность"
            options={[
              { value: 'weekly', label: 'Еженедельно' },
              { value: 'monthly', label: 'Ежемесячно' },
              { value: 'yearly', label: 'Ежегодно' },
            ]}
            {...register('recurrenceRule.frequency')}
          />

          {selectedFrequency === 'weekly' && (
            <Select
              label="День недели"
              options={weekdayOptions.map(d => ({ value: d.value, label: d.label }))}
              {...register('recurrenceRule.dayOfPeriod', { valueAsNumber: true })}
            />
          )}

          {selectedFrequency === 'monthly' && (
            <Input
              label="День месяца (1-31)"
              type="number"
              min="1"
              max="31"
              error={errors.recurrenceRule?.dayOfPeriod?.message as string}
              {...register('recurrenceRule.dayOfPeriod', {
                required: 'Укажите день месяца',
                valueAsNumber: true,
                min: { value: 1, message: 'День должен быть от 1 до 31' },
                max: { value: 31, message: 'День должен быть от 1 до 31' },
              })}
            />
          )}

          {selectedFrequency === 'yearly' && (
            <Input
              label="День года (порядковый день от 1 до 365)"
              type="number"
              min="1"
              max="365"
              error={errors.recurrenceRule?.dayOfPeriod?.message as string}
              {...register('recurrenceRule.dayOfPeriod', {
                required: 'Укажите день года',
                valueAsNumber: true,
                min: { value: 1, message: 'День года должен быть от 1 до 365' },
                max: { value: 365, message: 'День года должен быть от 1 до 365' },
              })}
            />
          )}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Комментарий</label>
        <textarea
          className="textarea"
          rows={3}
          placeholder="например, Оплата картой Visa"
          {...register('comment')}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit" variant="primary" disabled={categoryOptions.length === 0}>
          Сохранить
        </Button>
      </div>
    </form>
  );
};
