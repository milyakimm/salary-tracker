import React from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="app-container">
      <div className="bg-gradient-mesh"></div>
      <Sidebar />
      <div className="app-main">
        <main className="content-wrapper">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
};
