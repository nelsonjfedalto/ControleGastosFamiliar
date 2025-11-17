/**
 * Subtrai um número especificado de dias úteis de uma determinada data.
 * Dias úteis são considerados de segunda a sexta-feira.
 * @param startingDate A data inicial da qual subtrair.
 * @param daysToSubtract O número de dias úteis a serem subtraídos.
 * @returns O novo objeto Date.
 */
function subtractBusinessDays(startingDate: Date, daysToSubtract: number): Date {
  let currentDate = new Date(startingDate.getTime());
  let daysSubtracted = 0;

  while (daysSubtracted < daysToSubtract) {
    currentDate.setDate(currentDate.getDate() - 1);
    const dayOfWeek = currentDate.getDay();
    // 0 = Domingo, 6 = Sábado
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      daysSubtracted++;
    }
  }

  return currentDate;
}

/**
 * Calcula a data de fechamento da fatura de um cartão de crédito com base na data de vencimento.
 * A data de fechamento é 10 dias úteis antes da data de vencimento.
 * @param dueDateDay O dia do mês em que a fatura vence (1-31).
 * @returns A data de fechamento calculada.
 */
export function getClosingDate(dueDateDay: number): Date {
  const now = new Date();
  let dueYear = now.getFullYear();
  let dueMonth = now.getMonth();

  // Se hoje for depois da data de vencimento deste mês, calcula para a fatura do próximo mês
  if (now.getDate() > dueDateDay) {
    dueMonth += 1;
    if (dueMonth > 11) {
      dueMonth = 0;
      dueYear += 1;
    }
  }
  
  // Cria o objeto de data de vencimento para o mês/ano correto.
  // Lida com casos como solicitar o dia 31 em um mês de 30 dias.
  const nextMonth = new Date(dueYear, dueMonth + 1, 0);
  const daysInMonth = nextMonth.getDate();
  const actualDueDateDay = Math.min(dueDateDay, daysInMonth);

  const dueDate = new Date(dueYear, dueMonth, actualDueDateDay);

  return subtractBusinessDays(dueDate, 10);
}
