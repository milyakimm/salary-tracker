import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  History,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Settings
} from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Сводка', icon: <LayoutDashboard size={20} /> },
    { to: '/transactions', label: 'История', icon: <History size={20} /> },
    { to: '/income', label: 'Доходы', icon: <TrendingUp size={20} /> },
    { to: '/expenses', label: 'Расходы', icon: <TrendingDown size={20} /> },
    { to: '/reports', label: 'Отчеты', icon: <BarChart3 size={20} /> },
    { to: '/settings', label: 'Настройки', icon: <Settings size={20} /> },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `bottom-nav-link ${isActive ? 'bottom-nav-link-active' : ''}`
          }
        >
          {item.icon}
          <span className="bottom-nav-label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
