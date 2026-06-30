import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

interface CategoryBreakdownChartProps {
  data: { categoryName: string; amount: number }[];
}

const COLORS = ['#6366f1', '#38bdf8', '#fb7185', '#34d399', '#fbbf24', '#a78bfa', '#f472b6', '#22d3ee'];

export const CategoryBreakdownChart: React.FC<CategoryBreakdownChartProps> = ({ data }) => {
  const chartData = data
    .filter(item => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '360px', width: '100%' }}>
      <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 700 }}>
        РАСХОДЫ ПО КАТЕГОРИЯМ
      </h3>

      {chartData.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Нет данных для отображения диаграммы</p>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: '280px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
              <XAxis
                type="number"
                tickFormatter={(val) => {
                  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
                  if (val >= 1000) return `${(val / 1000).toFixed(0)}k`;
                  return String(val);
                }}
                tick={{ fill: 'var(--text-secondary)', fontSize: '11px' }}
              />
              <YAxis
                dataKey="categoryName"
                type="category"
                tick={{ fill: 'var(--text-secondary)', fontSize: '11px' }}
                width={100}
              />
              <Tooltip
                formatter={(value: any) => [formatCurrency(Number(value) || 0), 'Сумма']}
                contentStyle={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)'
                }}
              />
              <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
