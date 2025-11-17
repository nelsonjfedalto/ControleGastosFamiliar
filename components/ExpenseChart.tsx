import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ExpenseChartProps {
  fixedTotal: number;
  creditCardTotal: number;
}

const COLORS = ['#4ade80', '#22c55e']; // Light Green and Darker Green

const ExpenseChart: React.FC<ExpenseChartProps> = ({ fixedTotal, creditCardTotal }) => {
  const data = [
    { name: 'Despesas Fixas', value: fixedTotal },
    { name: 'Cartão de Crédito', value: creditCardTotal },
  ];

  if (fixedTotal === 0 && creditCardTotal === 0) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-md h-80 flex items-center justify-center">
        <p className="text-gray-500">Nenhuma despesa para exibir no gráfico.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-md h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
            label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
              const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
              return (
                <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              );
            }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;