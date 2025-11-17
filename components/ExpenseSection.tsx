import React from 'react';
import { Expense } from '../types';
import AddExpenseForm from './AddExpenseForm';
import ExpenseList from './ExpenseList';

interface ExpenseSectionProps {
  title: string;
  expenses: Expense[];
  onAdd: (description: string, amount: number) => void;
  onDelete: (id: string) => void;
  children?: React.ReactNode;
}

const ExpenseSection: React.FC<ExpenseSectionProps> = ({ title, expenses, onAdd, onDelete, children }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-green-600 mb-4">{title}</h2>
      {children}
      <AddExpenseForm onAdd={onAdd} />
      <ExpenseList expenses={expenses} onDelete={onDelete} />
    </div>
  );
};

export default ExpenseSection;