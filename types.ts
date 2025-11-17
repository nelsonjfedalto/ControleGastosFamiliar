
export enum ExpenseType {
  FIXED = 'FIXED',
  CREDIT_CARD = 'CREDIT_CARD'
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  type: ExpenseType;
}
