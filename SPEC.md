# Технический SPEC:Личное приложение для учёта финансов

**Версия:** 1.0
**Дата:** 25 июня 2026
**На основе:** PRD v1.0
**Стек:** React + Vite (SPA, без backend)

---

## 0. Решения по открытым вопросам PRD

Зафиксированные ответы, влияющие на архитектуру:

| Вопрос | Решение | Влияние на SPEC |
|---|---|---|
| Валюта | Одна фиксированная валюта, без выбора | Валюта — константа в конфиге, нет поля "валюта" в моделях, нет конвертации |
| Автоматизация подписок | Без автогенерации и напоминаний — только флаг `isRecurring` для аналитики | Не нужен cron/scheduler; регулярность — просто метаданные на записи |
| Графики | Нужны уже в MVP | Графики входят в Definition of Done v1, библиотека графиков — часть стека v1 |
| PIN-код | Не нужен | Нет экрана входа, нет модуля авторизации |

---

## 1. Стек технологий

| Слой | Технология | Назначение |
|---|---|---|
| Сборка | **Vite** | Дев-сервер, бандлинг |
| UI-библиотека | **React 18** | Компоненты, хуки |
| Язык | **TypeScript** | Типизация моделей данных и компонентов |
| Роутинг | **react-router-dom v6** | Навигация между страницами (SPA) |
| Стейт-менеджмент | **React Context + useReducer**, либо **Zustand** | Глобальное состояние (доходы, расходы, категории) |
| Хранение данных | **localStorage** (обёртка через утилиту `storage.ts`) | Персистентность без сервера |
| Графики | **Recharts** | Столбчатые и круговые диаграммы |
| Формы | **react-hook-form** + **zod** (валидация схем) | Формы добавления/редактирования записей |
| Стили | **CSS Modules** или **Tailwind CSS** (на выбор разработчика) | Адаптивная вёрстка |
| Даты | **date-fns** | Работа с датами, периодами, фильтрацией |
| Уникальные ID | **uuid** (или `crypto.randomUUID()`) | Генерация id для записей |
| Иконки | **lucide-react** | Иконки в UI |

**Примечание:** TypeScript не обязателен, но настоятельно рекомендован — структура данных из PRD (раздел 6) ложится прямо в типы и снижает количество багов при работе с локальным хранилищем без backend-валидации.

---

## 2. Архитектура приложения

```
Browser
  └── React SPA (Vite build)
        ├── Pages (Dashboard, Transactions, Income, Expenses, Reports, Settings)
        ├── Shared components (Modal, Button, FormFields, Charts...)
        ├── State layer (Context/Store: incomes, expenses, categories, sources)
        └── Persistence layer (localStorage adapter)
                └── Browser localStorage (единственное хранилище, без сервера)
```

Поскольку backend отсутствует, вся бизнес-логика (суммирование, фильтрация по периодам, разбивка по категориям) выполняется на клиенте в **selectors/utils**, не в компонентах — компоненты только отображают результат.

---

## 3. Структура проекта (файлы и папки)

```
finance-tracker/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── src/
    ├── main.tsx
    ├── App.tsx                     # роутинг, общий layout
    │
    ├── types/
    │   ├── income.ts                # IncomeSource, IncomeEntry
    │   ├── expense.ts                # ExpenseCategory, ExpenseEntry
    │   └── common.ts                 # Period, RecurrenceRule и т.п.
    │
    ├── store/
    │   ├── AppContext.tsx            # Context + Provider
    │   ├── appReducer.ts             # actions: ADD_INCOME, DELETE_EXPENSE и т.д.
    │   └── useAppStore.ts            # хук доступа к store
    │
    ├── persistence/
    │   ├── storage.ts                # get/set/remove обёртка над localStorage
    │   ├── schema.ts                  # ключи хранения, версия схемы данных
    │   └── exportImport.ts            # экспорт в JSON/CSV, импорт из JSON
    │
    ├── utils/
    │   ├── dateUtils.ts               # начало/конец месяца, диапазоны периодов
    │   ├── calculations.ts            # суммы доходов/расходов, баланс, группировка
    │   └── formatters.ts              # форматирование сумм, дат (локаль)
    │
    ├── constants/
    │   ├── categories.ts              # дефолтные категории расходов
    │   └── currency.ts                # фиксированная валюта приложения
    │
    ├── components/
    │   ├── layout/
    │   │   ├── AppShell.tsx           # общий layout: header + nav + content
    │   │   ├── Sidebar.tsx            # навигация (desktop)
    │   │   └── BottomNav.tsx          # навигация (mobile)
    │   ├── common/
    │   │   ├── Button.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Input.tsx
    │   │   ├── Select.tsx
    │   │   ├── DateRangePicker.tsx
    │   │   ├── ConfirmDialog.tsx
    │   │   └── EmptyState.tsx
    │   ├── dashboard/
    │   │   ├── BalanceCard.tsx
    │   │   ├── PeriodSwitcher.tsx
    │   │   ├── IncomeSummaryCard.tsx
    │   │   ├── ExpenseSummaryCard.tsx
    │   │   ├── ExpenseByCategoryChart.tsx   # круговая диаграмма (Recharts)
    │   │   └── QuickAddButton.tsx           # плавающая кнопка "+"
    │   ├── transactions/
    │   │   ├── TransactionList.tsx
    │   │   ├── TransactionListItem.tsx
    │   │   ├── TransactionFilters.tsx
    │   │   └── TransactionSearch.tsx
    │   ├── income/
    │   │   ├── IncomeSourceList.tsx
    │   │   ├── IncomeSourceForm.tsx
    │   │   ├── IncomeEntryForm.tsx
    │   │   └── IncomeEntryList.tsx
    │   ├── expense/
    │   │   ├── ExpenseCategoryList.tsx
    │   │   ├── ExpenseCategoryForm.tsx
    │   │   ├── ExpenseEntryForm.tsx
    │   │   └── RecurringBadge.tsx
    │   ├── reports/
    │   │   ├── MonthlyTrendChart.tsx        # столбчатая: доходы vs расходы по месяцам
    │   │   ├── CategoryBreakdownChart.tsx   # расходы по категориям
    │   │   └── ReportPeriodSelector.tsx
    │   └── settings/
    │       ├── DataExportImport.tsx
    │       ├── CategoryManager.tsx
    │       ├── SourceManager.tsx
    │       └── ClearDataButton.tsx
    │
    └── pages/
        ├── DashboardPage.tsx
        ├── TransactionsPage.tsx
        ├── IncomePage.tsx
        ├── ExpensesPage.tsx
        ├── ReportsPage.tsx
        └── SettingsPage.tsx
```

---

## 4. Список страниц (роутинг)

| Путь | Страница | Назначение |
|---|---|---|
| `/` | **Dashboard** | Баланс за период, сводка доходов/расходов, круговая диаграмма по категориям, быстрое добавление операции |
| `/transactions` | **Transactions** (История операций) | Полный список доходов и расходов, фильтры, поиск, редактирование/удаление |
| `/income` | **Income** (Доходы) | Управление источниками дохода + список записей о доходах |
| `/expenses` | **Expenses** (Расходы) | Управление категориями + список записей о расходах, добавление новых |
| `/reports` | **Reports** (Отчёты) | Графики: динамика по месяцам, разбивка по категориям, доходы vs расходы |
| `/settings` | **Settings** (Настройки) | Экспорт/импорт данных, управление категориями и источниками, очистка данных |

Модальные/вложенные экраны (не отдельные роуты, а модалки или drawer):
- **Add/Edit Income Entry** — модалка, открывается с Dashboard и со страницы Income
- **Add/Edit Expense Entry** — модалка, открывается с Dashboard и со страницы Expenses
- **Add/Edit Category** — модалка со страницы Expenses/Settings
- **Add/Edit Income Source** — модалка со страницы Income/Settings

Навигация: на desktop — боковой Sidebar (6 пунктов), на mobile — нижний BottomNav (иконки, как в банковских приложениях).

---

## 5. Структура данных (TypeScript-типы)

### 5.1 Базовые типы

```typescript
// types/common.ts

export type UUID = string;

export type RecurrenceFrequency = 'monthly' | 'weekly' | 'yearly';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  dayOfPeriod: number; // день месяца/недели начисления, 1-31 или 1-7
}

export type PeriodPreset = 'currentMonth' | 'lastMonth' | 'currentYear' | 'custom';

export interface PeriodRange {
  preset: PeriodPreset;
  startDate: string; // ISO 8601, например "2026-06-01"
  endDate: string;
}
```

### 5.2 Доходы

```typescript
// types/income.ts

export interface IncomeSource {
  id: UUID;
  name: string;                    // "Основная работа", "Фриланс"
  type: 'fixed' | 'oneTime';       // постоянный / разовый источник
  createdAt: string;                // ISO дата создания
  archived: boolean;                // мягкое удаление (скрыт, но история сохраняется)
}

export interface IncomeEntry {
  id: UUID;
  sourceId: UUID;                   // ссылка на IncomeSource
  amount: number;                   // в минимальных единицах валюты (избегаем float-ошибок) либо number с фиксированной точностью
  date: string;                     // ISO 8601 "2026-06-25"
  comment?: string;
  createdAt: string;
  updatedAt: string;
}
```

### 5.3 Расходы

```typescript
// types/expense.ts

export interface ExpenseCategory {
  id: UUID;
  name: string;
  isCustom: boolean;                // false для предустановленных
  icon?: string;                    // имя иконки lucide-react
  archived: boolean;
}

export interface ExpenseEntry {
  id: UUID;
  categoryId: UUID;
  amount: number;
  date: string;                     // ISO 8601
  description: string;              // "Netflix", "Аренда квартиры за июнь"
  comment?: string;
  isRecurring: boolean;
  recurrenceRule?: RecurrenceRule;  // обязателен, если isRecurring === true
  createdAt: string;
  updatedAt: string;
}
```

### 5.4 Общий тип операции (для списка истории)

```typescript
// types/common.ts (продолжение)

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: UUID;
  type: TransactionType;
  amount: number;
  date: string;
  label: string;          // название источника (для income) или description (для expense)
  categoryOrSourceId: UUID;
  isRecurring?: boolean;  // только для expense
}
```
`Transaction` — это derived-тип, вычисляемый в selectors путём объединения `IncomeEntry[]` и `ExpenseEntry[]` для единого списка в Transactions Page. Не хранится отдельно.

### 5.5 Корневая модель хранения (localStorage)

```typescript
// persistence/schema.ts

export interface AppState {
  schemaVersion: number;            // для будущих миграций данных
  incomeSources: IncomeSource[];
  incomeEntries: IncomeEntry[];
  expenseCategories: ExpenseCategory[];
  expenseEntries: ExpenseEntry[];
  settings: {
    theme: 'light' | 'dark';        // опционально, v2
  };
}

export const STORAGE_KEY = 'finance-tracker-data';
export const CURRENT_SCHEMA_VERSION = 1;
```

Всё хранится под одним ключом `finance-tracker-data` в виде единого JSON-объекта — это упрощает экспорт/импорт (выгружается/загружается весь `AppState` целиком) и избегает рассинхронизации между несколькими ключами localStorage.

### 5.6 Дефолтные категории (constants/categories.ts)

```typescript
export const DEFAULT_EXPENSE_CATEGORIES: Omit<ExpenseCategory, 'id'>[] = [
  { name: 'Подписки', isCustom: false, icon: 'repeat', archived: false },
  { name: 'Коммунальные услуги', isCustom: false, icon: 'plug', archived: false },
  { name: 'Продукты', isCustom: false, icon: 'shopping-cart', archived: false },
  { name: 'Аренда / ипотека', isCustom: false, icon: 'home', archived: false },
  { name: 'Транспорт', isCustom: false, icon: 'car', archived: false },
  { name: 'Здоровье', isCustom: false, icon: 'heart-pulse', archived: false },
  { name: 'Развлечения', isCustom: false, icon: 'film', archived: false },
  { name: 'Прочее', isCustom: false, icon: 'more-horizontal', archived: false },
];
```

### 5.7 Валюта (constants/currency.ts)

```typescript
export const APP_CURRENCY = {
  code: 'UZS',      // зафиксировать конкретный код при старте разработки
  symbol: 'сум',
  locale: 'ru-RU',
} as const;
```
Валюта — константа, не редактируется в UI Settings (согласно решению из раздела 0).

---

## 6. Компоненты — детальная спецификация

### 6.1 Dashboard Page

| Компонент | Props | Описание |
|---|---|---|
| `PeriodSwitcher` | `value: PeriodRange`, `onChange: (p: PeriodRange) => void` | Переключатель периода: текущий месяц / прошлый месяц / год / произвольный диапазон (открывает `DateRangePicker`) |
| `BalanceCard` | `income: number`, `expense: number` | Показывает баланс = income − expense, крупно, с цветовой индикацией (зелёный/красный) |
| `IncomeSummaryCard` | `totalIncome: number`, `bySource: {sourceName, amount}[]` | Сумма доходов + разбивка по источникам (мини-список) |
| `ExpenseSummaryCard` | `totalExpense: number`, `byCategory: {categoryName, amount, percent}[]` | Сумма расходов + список категорий с процентами |
| `ExpenseByCategoryChart` | `data: {categoryName, amount}[]` | Круговая диаграмма (Recharts `PieChart`) |
| `QuickAddButton` | `onAddIncome: () => void`, `onAddExpense: () => void` | Плавающая кнопка "+", открывает выбор: добавить доход / добавить расход → открывает соответствующую модалку |

### 6.2 Transactions Page

| Компонент | Props | Описание |
|---|---|---|
| `TransactionFilters` | `filters: FilterState`, `onChange` | Фильтр по типу (доход/расход/все), по категории/источнику, по диапазону дат |
| `TransactionSearch` | `value: string`, `onChange` | Поиск по описанию/комментарию |
| `TransactionList` | `transactions: Transaction[]` | Список, сгруппированный по дате (например, заголовки "25 июня 2026") |
| `TransactionListItem` | `transaction: Transaction`, `onEdit`, `onDelete` | Строка: иконка категории/источника, описание, сумма (цвет в зависимости от типа), значок "регулярный" если применимо |

### 6.3 Income Page

| Компонент | Props | Описание |
|---|---|---|
| `IncomeSourceList` | `sources: IncomeSource[]`, `onEdit`, `onArchive` | Список источников дохода с возможностью редактировать/архивировать |
| `IncomeSourceForm` | `initialValue?`, `onSubmit` | Форма создания/редактирования источника (название, тип fixed/oneTime) |
| `IncomeEntryForm` | `sources: IncomeSource[]`, `initialValue?`, `onSubmit` | Форма добавления записи дохода: выбор источника (select), сумма, дата, комментарий |
| `IncomeEntryList` | `entries: IncomeEntry[]`, `onEdit`, `onDelete` | Список записей о доходах за период |

### 6.4 Expenses Page

| Компонент | Props | Описание |
|---|---|---|
| `ExpenseCategoryList` | `categories: ExpenseCategory[]`, `onEdit`, `onArchive` | Список категорий (системные + пользовательские) |
| `ExpenseCategoryForm` | `initialValue?`, `onSubmit` | Форма создания/редактирования категории (название, иконка) |
| `ExpenseEntryForm` | `categories: ExpenseCategory[]`, `initialValue?`, `onSubmit` | Форма расхода: категория (select), сумма, дата, описание, комментарий, чекбокс "регулярный" → при включении показывает выбор периодичности (`monthly/weekly/yearly`) и день |
| `RecurringBadge` | `rule: RecurrenceRule` | Небольшой визуальный значок/тег "Ежемесячно · 5 число" на записи |

### 6.5 Reports Page

| Компонент | Props | Описание |
|---|---|---|
| `ReportPeriodSelector` | `value`, `onChange` | Выбор диапазона для отчётов (последние 6/12 месяцев, год, произвольно) |
| `MonthlyTrendChart` | `data: {month, income, expense}[]` | Столбчатая диаграмма (Recharts `BarChart`), два ряда: доходы/расходы по месяцам |
| `CategoryBreakdownChart` | `data: {categoryName, amount}[]` | Диаграмма расходов по категориям за выбранный период (Pie или горизонтальный Bar) |

### 6.6 Settings Page

| Компонент | Props | Описание |
|---|---|---|
| `DataExportImport` | — | Кнопка "Экспортировать данные" (скачивает `.json`), input для импорта файла с подтверждением перезаписи |
| `CategoryManager` | `categories: ExpenseCategory[]` | Полное управление категориями (добавление/переименование/архивация) |
| `SourceManager` | `sources: IncomeSource[]` | Полное управление источниками дохода |
| `ClearDataButton` | `onConfirm` | Кнопка очистки всех данных с обязательным `ConfirmDialog` |

### 6.7 Общие (Shared) компоненты

| Компонент | Назначение |
|---|---|
| `Modal` | Универсальная модалка (формы добавления/редактирования) |
| `ConfirmDialog` | Подтверждение удаления/очистки данных |
| `Button`, `Input`, `Select` | Базовые UI-примитивы, единый стиль |
| `DateRangePicker` | Выбор произвольного диапазона дат |
| `EmptyState` | Заглушка "Пока нет операций" с CTA на добавление |
| `AppShell` | Общий layout: header + контент + навигация |
| `Sidebar` / `BottomNav` | Навигация: Sidebar для desktop (≥768px), BottomNav для mobile (<768px) |

---

## 7. Бизнес-логика (utils/calculations.ts) — ключевые функции

```typescript
// Сигнатуры основных вычислительных функций

function filterByPeriod<T extends { date: string }>(
  items: T[],
  period: PeriodRange
): T[];

function calculateTotalIncome(entries: IncomeEntry[]): number;

function calculateTotalExpense(entries: ExpenseEntry[]): number;

function groupIncomeBySource(
  entries: IncomeEntry[],
  sources: IncomeSource[]
): { sourceId: UUID; sourceName: string; amount: number }[];

function groupExpenseByCategory(
  entries: ExpenseEntry[],
  categories: ExpenseCategory[]
): { categoryId: UUID; categoryName: string; amount: number; percent: number }[];

function buildMonthlyTrend(
  incomeEntries: IncomeEntry[],
  expenseEntries: ExpenseEntry[],
  monthsCount: number
): { month: string; income: number; expense: number }[];

function mergeToTransactions(
  incomeEntries: IncomeEntry[],
  expenseEntries: ExpenseEntry[],
  sources: IncomeSource[],
  categories: ExpenseCategory[]
): Transaction[];
```

Все эти функции — чистые (pure functions), без побочных эффектов, легко покрываются unit-тестами (Vitest, поставляется вместе с Vite).

---

## 8. Персистентность (persistence/storage.ts)

```typescript
// Обёртка над localStorage с try/catch и сериализацией

function loadAppState(): AppState; // читает STORAGE_KEY, если пусто — возвращает initialState с дефолтными категориями
function saveAppState(state: AppState): void; // сериализует в JSON и пишет в localStorage
```

**Автосохранение:** Store (Context/Reducer) подписывается на каждое изменение состояния через `useEffect` и вызывает `saveAppState` (с debounce ~300мс, чтобы не писать в localStorage на каждый символ ввода в форме).

**Экспорт (persistence/exportImport.ts):**
```typescript
function exportToJSON(state: AppState): void; // создаёт Blob, триггерит скачивание файла finance-tracker-backup-{date}.json
function exportToCSV(transactions: Transaction[]): void; // опционально — отдельный CSV для истории операций
function importFromJSON(file: File): Promise<AppState>; // парсит, валидирует schemaVersion, возвращает AppState
```

**Валидация при импорте:** проверка `schemaVersion`, наличия обязательных полей (через zod-схему) перед заменой текущего состояния — с предупреждением пользователю, что текущие данные будут перезаписаны.

---

## 9. Адаптивность (breakpoints)

| Breakpoint | Ширина | Поведение |
|---|---|---|
| Mobile | < 768px | `BottomNav`, одна колонка, карточки Dashboard друг под другом, `QuickAddButton` — плавающая круглая кнопка справа снизу |
| Tablet/Desktop | ≥ 768px | `Sidebar` слева, многоколоночная сетка на Dashboard (Balance + Income + Expense в один ряд), графики крупнее |

---

## 10. Definition of Done (для MVP v1)

- [ ] Все 6 страниц реализованы и доступны через роутинг
- [ ] CRUD для источников дохода и записей о доходах
- [ ] CRUD для категорий расходов и записей о расходах, включая флаг `isRecurring` + `recurrenceRule`
- [ ] Dashboard показывает баланс, суммы по источникам/категориям и круговую диаграмму за выбранный период
- [ ] Reports показывает столбчатую диаграмму по месяцам (доходы vs расходы) и разбивку по категориям
- [ ] История операций с фильтрами (тип/категория/дата) и поиском
- [ ] Экспорт всех данных в JSON-файл и импорт обратно с валидацией
- [ ] Все данные переживают перезагрузку страницы (автосохранение в localStorage)
- [ ] Адаптивная вёрстка корректна от 320px до desktop
- [ ] Нет авторизации/PIN — приложение открывается напрямую на Dashboard

---

## 11. Зависимости (package.json — основные пакеты)

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "recharts": "^2.x",
    "react-hook-form": "^7.x",
    "zod": "^3.x",
    "date-fns": "^3.x",
    "uuid": "^9.x",
    "lucide-react": "^0.x"
  },
  "devDependencies": {
    "vite": "^5.x",
    "typescript": "^5.x",
    "@vitejs/plugin-react": "^4.x",
    "vitest": "^1.x"
  }
}
```

---

*Конец документа*
