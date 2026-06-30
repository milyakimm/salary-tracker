import React from 'react';
import { useForm } from 'react-hook-form';
import { ExpenseCategory } from '../../types/expense';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';

interface ExpenseCategoryFormProps {
  initialValues?: ExpenseCategory;
  onSubmit: (data: { name: string; icon: string }) => void;
  onCancel: () => void;
}

export const ExpenseCategoryForm: React.FC<ExpenseCategoryFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ name: string; icon: string }>({
    defaultValues: initialValues ? {
      name: initialValues.name,
      icon: initialValues.icon || 'MoreHorizontal',
    } : {
      name: '',
      icon: 'MoreHorizontal',
    },
  });

  const iconOptions = [
    { value: 'ShoppingCart', label: 'Продукты 🛒' },
    { value: 'Home', label: 'Жилье / Аренда 🏠' },
    { value: 'Car', label: 'Транспорт / Авто 🚗' },
    { value: 'HeartPulse', label: 'Здоровье 🏥' },
    { value: 'Film', label: 'Развлечения 🎬' },
    { value: 'Plug', label: 'Коммунальные ⚡' },
    { value: 'Repeat', label: 'Подписки 🔁' },
    { value: 'Coffee', label: 'Кафе / Рестораны ☕' },
    { value: 'Gift', label: 'Подарки 🎁' },
    { value: 'Shirt', label: 'Одежда 👕' },
    { value: 'GraduationCap', label: 'Образование 🎓' },
    { value: 'Plane', label: 'Путешествия ✈️' },
    { value: 'Wrench', label: 'Ремонт 🔧' },
    { value: 'MoreHorizontal', label: 'Прочее 💬' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Название категории"
        placeholder="например, Спортзал"
        error={errors.name?.message}
        {...register('name', {
          required: 'Введите название категории',
          maxLength: { value: 50, message: 'Максимум 50 символов' },
        })}
      />

      <Select
        label="Иконка категории"
        options={iconOptions}
        error={errors.icon?.message}
        {...register('icon', { required: 'Выберите иконку' })}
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
