import React, { useMemo } from 'react';
import { getClosingDate } from '../utils/dateUtils';

interface CreditCardInfoProps {
  dueDate: number;
  onDueDateChange: (day: number) => void;
}

const CreditCardInfo: React.FC<CreditCardInfoProps> = ({ dueDate, onDueDateChange }) => {
  const closingDate = useMemo(() => getClosingDate(dueDate), [dueDate]);

  const formattedClosingDate = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(closingDate);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onDueDateChange(parseInt(e.target.value, 10));
  };

  return (
    <div className="bg-slate-100 p-4 rounded-lg mb-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200">
      <div className="flex items-center gap-2">
        <label htmlFor="due-date-select" className="text-gray-600 font-semibold">
          Dia do Vencimento:
        </label>
        <select
          id="due-date-select"
          value={dueDate}
          onChange={handleSelectChange}
          className="bg-slate-200 text-gray-800 border border-slate-300 rounded-md py-1 px-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          aria-label="Selecione o dia de vencimento do cartão"
        >
          {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
            <option key={day} value={day}>{day}</option>
          ))}
        </select>
      </div>
      <div className="text-center sm:text-right">
        <p className="text-gray-600">
          Próximo fechamento: <span className="font-bold text-green-600">{formattedClosingDate}</span>
        </p>
        <p className="text-xs text-gray-500">(10 dias úteis antes do vencimento)</p>
      </div>
    </div>
  );
};

export default CreditCardInfo;