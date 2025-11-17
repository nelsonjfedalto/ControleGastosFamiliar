import React, { useMemo } from 'react';
import Header from './components/Header';
import Summary from './components/Summary';
import ExpenseSection from './components/ExpenseSection';
import ExpenseChart from './components/ExpenseChart';
import CreditCardInfo from './components/CreditCardInfo';
import ExportControls from './components/ExportControls';
import useLocalStorage from './hooks/useLocalStorage';
import { generatePdf } from './utils/pdfGenerator';
import { Expense, ExpenseType } from './types';

const App: React.FC = () => {
  const [fixedExpenses, setFixedExpenses] = useLocalStorage<Expense[]>('fixedExpenses', []);
  const [creditCardExpenses, setCreditCardExpenses] = useLocalStorage<Expense[]>('creditCardExpenses', []);
  const [creditCardDueDate, setCreditCardDueDate] = useLocalStorage<number>('creditCardDueDate', 10);

  const addExpense = (
    description: string,
    amount: number,
    type: ExpenseType,
    setter: React.Dispatch<React.SetStateAction<Expense[]>>
  ) => {
    const newExpense: Expense = {
      id: new Date().toISOString(),
      description,
      amount,
      type,
    };
    setter(prev => [...prev, newExpense]);
  };

  const deleteExpense = (id: string, type: ExpenseType) => {
    if (type === ExpenseType.FIXED) {
      setFixedExpenses(prev => prev.filter(exp => exp.id !== id));
    } else {
      setCreditCardExpenses(prev => prev.filter(exp => exp.id !== id));
    }
  };

  const { fixedTotal, creditCardTotal, grandTotal } = useMemo(() => {
    const fixedTotal = fixedExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const creditCardTotal = creditCardExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const grandTotal = fixedTotal + creditCardTotal;
    return { fixedTotal, creditCardTotal, grandTotal };
  }, [fixedExpenses, creditCardExpenses]);

  const handleExport = (month: number, year: number) => {
    const allExpenses = [...fixedExpenses, ...creditCardExpenses];
    
    const filtered = allExpenses.filter(expense => {
      const expenseDate = new Date(expense.id);
      const matchYear = expenseDate.getFullYear() === year;
      const matchMonth = month === -1 || expenseDate.getMonth() === month; // -1 for all months
      return matchYear && matchMonth;
    });

    const filteredFixed = filtered.filter(e => e.type === ExpenseType.FIXED);
    const filteredCredit = filtered.filter(e => e.type === ExpenseType.CREDIT_CARD);

    generatePdf(filteredFixed, filteredCredit, month, year);
  };


  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <Summary 
          fixedTotal={fixedTotal} 
          creditCardTotal={creditCardTotal} 
          grandTotal={grandTotal} 
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <ExpenseSection
              title="Despesas Fixas"
              expenses={fixedExpenses}
              onAdd={(desc, amt) => addExpense(desc, amt, ExpenseType.FIXED, setFixedExpenses)}
              onDelete={(id) => deleteExpense(id, ExpenseType.FIXED)}
            />
            <ExpenseSection
              title="Despesas do Cartão de Crédito"
              expenses={creditCardExpenses}
              onAdd={(desc, amt) => addExpense(desc, amt, ExpenseType.CREDIT_CARD, setCreditCardExpenses)}
              onDelete={(id) => deleteExpense(id, ExpenseType.CREDIT_CARD)}
            >
              <CreditCardInfo 
                dueDate={creditCardDueDate}
                onDueDateChange={setCreditCardDueDate}
              />
            </ExpenseSection>
          </div>
          <div className="lg:col-span-1 flex flex-col gap-8">
             <ExpenseChart fixedTotal={fixedTotal} creditCardTotal={creditCardTotal} />
             <ExportControls 
                expenses={[...fixedExpenses, ...creditCardExpenses]} 
                onExport={handleExport} 
             />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 mt-8 text-gray-600">
        <p>Desenvolvido com React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;