import React, { useState } from 'react';

interface AddExpenseFormProps {
  onAdd: (description: string, amount: number) => void;
}

const AddExpenseForm: React.FC<AddExpenseFormProps> = ({ onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (description.trim() && !isNaN(numericAmount) && numericAmount > 0) {
      onAdd(description, numericAmount);
      setDescription('');
      setAmount('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mt-4">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição da despesa"
        className="flex-grow bg-slate-200 text-gray-800 placeholder-gray-500 border border-slate-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Valor (R$)"
        className="w-full sm:w-32 bg-slate-200 text-gray-800 placeholder-gray-500 border border-slate-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
        min="0.01"
        step="0.01"
      />
      <button type="submit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300">
        Adicionar
      </button>
    </form>
  );
};

export default AddExpenseForm;