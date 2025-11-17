import React from 'react';

interface SummaryProps {
  fixedTotal: number;
  creditCardTotal: number;
  grandTotal: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const SummaryCard: React.FC<{ title: string; amount: number; colorClass: string }> = ({ title, amount, colorClass }) => (
  <div className={`bg-white p-6 rounded-xl shadow-md flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300`}>
    <h3 className="text-lg font-semibold text-gray-600">{title}</h3>
    <p className={`text-3xl font-bold mt-2 ${colorClass}`}>{formatCurrency(amount)}</p>
  </div>
);

const Summary: React.FC<SummaryProps> = ({ fixedTotal, creditCardTotal, grandTotal }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <SummaryCard title="Despesas Fixas" amount={fixedTotal} colorClass="text-green-500" />
      <SummaryCard title="Cartão de Crédito" amount={creditCardTotal} colorClass="text-green-600" />
      <SummaryCard title="Total Geral" amount={grandTotal} colorClass="text-green-700" />
    </section>
  );
};

export default Summary;