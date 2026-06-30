import React from 'react';
import { useForm } from 'react-hook-form';
import { IncomeSource } from '../../types/income';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

interface IncomeSourceFormProps {
  initialValues?: IncomeSource;
  onSubmit: (data: { name: string; type: 'fixed' | 'oneTime' }) => void;
  onCancel: () => void;
}

export const IncomeSourceForm: React.FC<IncomeSourceFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues || {
      name: '',
      type: 'fixed' as const,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Название источника"
        placeholder="например, Основная работа"
        error={errors.name?.message}
        {...register('name', {
          required: 'Введите название источника',
          maxLength: { value: 50, message: 'Максимум 50 символов' },
        })}
      />

      <Select
        label="Тип источника"
        options={[
          { value: 'fixed', label: 'Постоянный (оклад, аренда...)' },
          { value: 'oneTime', label: 'Разовый (фриланс, подарок...)' },
        ]}
        error={errors.type?.message}
        {...register('type', { required: 'Выберите тип' })}
      />

      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit" variant="primary">
          Сохранить
        </Button>
      </div>
    </form>
  );
};
