import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

interface MonthlyTrendChartProps {
  data: { month: string; income: number; expense: number }[];
}

export const MonthlyTrendChart: React.FC<MonthlyTrendChartProps> = ({ data }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '360px', width: '100%' }}>
      <h3 style={{ marginBottom: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: 700 }}>
        ДИНАМИКА ДОХОДОВ И РАСХОДОВ
      </h3>

      <div style={{ flex: 1, minHeight: '280px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-secondary)', fontSize: '11px' }} />
            <YAxis
              tickFormatter={(val) => {
                if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
                if (val >= 1000) return `${(val / 1000).toFixed(0)}k`;
                return String(val);
              }}
              tick={{ fill: 'var(--text-secondary)', fontSize: '11px' }}
            />
            <Tooltip
              formatter={(value: any) => [formatCurrency(Number(value) || 0), '']}
              contentStyle={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)'
              }}
            />
            <Legend verticalAlign="top" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            <Bar name="Доходы" dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar name="Расходы" dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
