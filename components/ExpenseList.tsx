import React from 'react';
import { Expense } from '../types';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const ExpenseItem: React.FC<{ expense: Expense; onDelete: (id: string) => void }> = ({ expense, onDelete }) => (
  <li className="flex items-center justify-between bg-slate-50 p-3 rounded-lg hover:bg-slate-200 transition-colors duration-200">
    <span className="text-gray-700">{expense.description}</span>
    <div className="flex items-center gap-4">
      <span className="font-semibold text-gray-900">{formatCurrency(expense.amount)}</span>
      <button onClick={() => onDelete(expense.id)} className="text-red-500 hover:text-red-600 transition-colors duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  </li>
);

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return <p className="text-gray-500 mt-4 text-center">Nenhuma despesa adicionada ainda.</p>;
  }
  return (
    <ul className="space-y-2 mt-4 max-h-60 overflow-y-auto pr-2">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
      ))}
    </ul>
  );
};

export default ExpenseList;