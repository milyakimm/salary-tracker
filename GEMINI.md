# Salary Tracker — AGENTS.md

## Commands

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` (vite) |
| Build | `npm run build` (tsc -b && vite build) |
| Lint | `npm run lint` (oxlint) |
| Preview | `npm run preview` |

No test framework is configured (no vitest, no test files). Build order matters: `tsc -b` first, then `vite build`.

## Architecture

- **React 19 + TypeScript 6.0 SP**A, no backend, no auth/PIN
- **State**: React Context + `useReducer` (not Zustand). Store in `src/store/` — `AppContext`, `appReducer`, `useAppStore`
- **Router**: react-router-dom v7 with 6 routes (Dashboard `/`, Transactions, Income, Expenses, Reports, Settings)
- **Persistence**: Single key `finance-tracker-data` in localStorage. Debounced auto-save (300ms) in `AppContext`
- **Forms**: react-hook-form + zod v4 validation
- **Charts**: recharts
- **Currency**: Fixed UZS, `ru-RU` locale — not user-configurable (see `constants/currency.ts`)
- **Theming**: Light/dark via CSS custom properties on `.dark` / `.light` classes on `<html>`

## Styling

- Custom CSS variables in `src/index.css` (~820 lines) — **no Tailwind, no CSS Modules, no CSS-in-JS**
- Class names like `.card`, `.btn`, `.modal-overlay`, `.form-group`, `.sidebar-link`, `.bottom-nav-link`
- Responsive breakpoint: `768px` (sidebar vs bottom nav, grid columns)

## Project structure

```
src/
├── main.tsx              # entry
├── App.tsx               # routing + layout
├── types/                # IncomeSource, IncomeEntry, ExpenseCategory, ExpenseEntry, Transaction
├── store/                # AppContext, appReducer, useAppStore
├── persistence/          # schema, storage (localStorage), exportImport (JSON/CSV)
├── utils/                # calculations, dateUtils, formatters
├── constants/            # categories (default 8), currency
├── components/           # layout, common, dashboard, income, expense, reports, transactions, settings
└── pages/                # 6 page components
```

## SPEC.md

Detailed design doc in `SPEC.md`. Some package versions in SPEC are stale (it says React 18 / react-router-dom v6 / TypeScript 5 / Vitest, but actual packages are React 19 / react-router-dom v7 / TS 6 / no Vitest). App name in SPEC is `finance-tracker` but package name is `temp-vite`.

## Key conventions

- `noUnusedLocals` and `noUnusedParameters` are `false` in `tsconfig.app.json` (relaxed for app code)
- `verbatimModuleSyntax` is `false` for app, `true` for node config
- `uuid` (v4) for ID generation, not `crypto.randomUUID()`
- Icons: `lucide-react` (PascalCase names like `ShoppingCart`, `HeartPulse`)
- Dates: `date-fns` + ISO 8601 strings (`YYYY-MM-DD`)
- Soft deletes: `archived: boolean` on categories and sources       
- All CRUD actions go through `appReducer` dispatch
