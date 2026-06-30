import React, { useState, useRef, useEffect } from 'react';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

interface QuickAddButtonProps {
  onAddIncome: () => void;
  onAddExpense: () => void;
}

export const QuickAddButton: React.FC<QuickAddButtonProps> = ({ onAddIncome, onAddExpense }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className="quick-add-container">
      {isOpen && (
        <div className="quick-add-menu">
          <button className="quick-add-item income" onClick={() => { onAddIncome(); setIsOpen(false); }}>
            <TrendingUp size={16} />
            <span>Доход</span>
          </button>
          <button className="quick-add-item expense" onClick={() => { onAddExpense(); setIsOpen(false); }}>
            <TrendingDown size={16} />
            <span>Расход</span>
          </button>
        </div>
      )}
      <button
        className={`quick-add-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Быстрое добавление"
      >
        <Plus size={24} />
      </button>
    </div>
  );
};
