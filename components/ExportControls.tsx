import React, { useState, useMemo } from 'react';
import { Expense } from '../types';

interface ExportControlsProps {
  expenses: Expense[];
  onExport: (month: number, year: number) => void;
}

const ExportControls: React.FC<ExportControlsProps> = ({ expenses, onExport }) => {
  const availableYears = useMemo(() => {
    const years = new Set(expenses.map(e => new Date(e.id).getFullYear()));
    return Array.from(years).sort((a, b) => b - a);
  }, [expenses]);
  
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(availableYears.length > 0 ? availableYears[0] : currentYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());

  const handleExportClick = () => {
    onExport(selectedMonth, selectedYear);
  };

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-green-600 mb-4">Exportar Relatório</h2>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label htmlFor="year-select" className="text-sm font-medium text-gray-600 mb-1">
            Ano
          </label>
          <select
            id="year-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="bg-slate-200 text-gray-800 border border-slate-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {availableYears.length > 0 ? availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            )) : <option value={currentYear}>{currentYear}</option>}
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="month-select" className="text-sm font-medium text-gray-600 mb-1">
            Mês
          </label>
          <select
            id="month-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="bg-slate-200 text-gray-800 border border-slate-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value={-1}>Todos os Meses</option>
            {monthNames.map((name, index) => (
              <option key={index} value={index}>{name}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleExportClick}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300 mt-2"
          disabled={expenses.length === 0}
        >
          Exportar para PDF
        </button>
      </div>
    </div>
  );
};

export default ExportControls;