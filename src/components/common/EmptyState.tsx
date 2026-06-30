import React from 'react';
import { Inbox } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionText,
  onAction,
  icon = <Inbox size={48} />,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3.5rem 1.5rem',
        textAlign: 'center',
        width: '100%',
      }}
    >
      <div style={{ marginBottom: '1.25rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'center' }}>
        {icon}
      </div>
      <h3 style={{ marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-primary)', fontSize: '1.1rem' }}>
        {title}
      </h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '320px', marginBottom: actionText ? '1.5rem' : 0 }}>
        {description}
      </p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction} size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
};
