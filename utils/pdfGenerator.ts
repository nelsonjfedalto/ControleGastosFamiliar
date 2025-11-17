import { Expense } from '../types';

// As bibliotecas jsPDF e seu plugin são carregadas por meio de tags de script em index.html, criando objetos globais.
// Precisamos informar ao TypeScript sobre eles.
declare global {
  interface Window {
    jspdf: {
      jsPDF: any; // Usando 'any' porque não temos as definições de tipo completas
    };
  }
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('pt-BR').format(new Date(dateString));
}

export const generatePdf = (
  fixedExpenses: Expense[],
  creditCardExpenses: Expense[],
  month: number,
  year: number
) => {
  // 1. Verifica se a biblioteca jsPDF foi carregada corretamente.
  if (typeof window.jspdf === 'undefined' || typeof window.jspdf.jsPDF === 'undefined') {
    console.error("A biblioteca jsPDF não foi encontrada no objeto window. Verifique se o script foi carregado em index.html.");
    alert("Erro ao exportar: A biblioteca de geração de PDF não pôde ser carregada. Verifique sua conexão ou desative bloqueadores de anúncio e tente novamente.");
    return;
  }

  const jsPDF = window.jspdf.jsPDF;
  const doc = new jsPDF();

  // 2. Verifica se o plugin autoTable foi carregado corretamente.
  if (typeof (doc as any).autoTable !== 'function') {
    console.error("O plugin jsPDF-AutoTable não foi encontrado. Verifique se o script foi carregado em index.html.");
    alert("Erro ao exportar: O plugin para gerar tabelas no PDF não pôde ser carregado.");
    return;
  }


  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const period = month === -1 ? `Ano de ${year}` : `${monthNames[month]} de ${year}`;
  
  const fixedTotal = fixedExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const creditCardTotal = creditCardExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const grandTotal = fixedTotal + creditCardTotal;

  // Header
  doc.setFontSize(20);
  doc.text('Relatório de Despesas Familiares', 14, 22);
  doc.setFontSize(12);
  doc.text(`Período: ${period}`, 14, 30);

  // Summary
  doc.setFontSize(14);
  doc.text('Resumo do Período', 14, 45);
  doc.setFontSize(10);
  doc.text(`Total de Despesas Fixas: ${formatCurrency(fixedTotal)}`, 14, 52);
  doc.text(`Total do Cartão de Crédito: ${formatCurrency(creditCardTotal)}`, 14, 58);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`Total Geral: ${formatCurrency(grandTotal)}`, 14, 66);
  doc.setFont('helvetica', 'normal');

  // Fixed Expenses Table
  if (fixedExpenses.length > 0) {
    const fixedBody = fixedExpenses.map(exp => [
        formatDate(exp.id),
        exp.description, 
        formatCurrency(exp.amount)
    ]);

    (doc as any).autoTable({
      head: [['Data', 'Descrição', 'Valor']],
      body: fixedBody,
      startY: 80,
      headStyles: { fillColor: [34, 197, 94] }, // green-500
      didDrawPage: (data: any) => {
        doc.setFontSize(16);
        doc.text('Despesas Fixas', 14, data.settings.margin.top - 10);
      }
    });
  }

  // Credit Card Expenses Table
  if (creditCardExpenses.length > 0) {
    const creditBody = creditCardExpenses.map(exp => [
        formatDate(exp.id),
        exp.description, 
        formatCurrency(exp.amount)
    ]);
    
    const previousTable = (doc as any).autoTable.previous;
    const startY = fixedExpenses.length > 0 && previousTable ? previousTable.finalY + 20 : 80;

    (doc as any).autoTable({
      head: [['Data', 'Descrição', 'Valor']],
      body: creditBody,
      startY: startY,
      headStyles: { fillColor: [22, 163, 74] }, // green-600
      didDrawPage: (data: any) => {
        doc.setFontSize(16);
        doc.text('Despesas do Cartão de Crédito', 14, data.settings.margin.top - 10);
      }
    });
  }

  // Save the PDF
  const fileName = `relatorio_despesas_${year}_${month === -1 ? 'anual' : String(month + 1).padStart(2, '0')}.pdf`;
  doc.save(fileName);
};
