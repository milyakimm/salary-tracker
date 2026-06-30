import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import {
  LayoutDashboard,
  History,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Settings,
  Sun,
  Moon,
  PiggyBank
} from 'lucide-react';

interface SidebarProps {}

export const Sidebar: React.FC<SidebarProps> = () => {
  const { state, dispatch } = useAppStore();
  const theme = state.settings.theme;

  const toggleTheme = () => {
    dispatch({ type: 'SET_THEME', payload: theme === 'dark' ? 'light' : 'dark' });
  };

  const navItems = [
    { to: '/', label: 'Дашборд', icon: <LayoutDashboard size={20} /> },
    { to: '/transactions', label: 'История', icon: <History size={20} /> },
    { to: '/income', label: 'Доходы', icon: <TrendingUp size={20} /> },
    { to: '/expenses', label: 'Расходы', icon: <TrendingDown size={20} /> },
    { to: '/reports', label: 'Отчеты', icon: <BarChart3 size={20} /> },
    { to: '/settings', label: 'Настройки', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <PiggyBank size={28} className="logo-icon" />
        <span className="logo-text">SalaryTracker</span>
      </div>
      
      <nav className="sidebar-menu">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? (
            <>
              <Sun size={18} />
              <span>Светлая тема</span>
            </>
          ) : (
            <>
              <Moon size={18} />
              <span>Темная тема</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
