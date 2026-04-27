export interface Expense {
  id?: number;
  category: string;
  amount: number;
  date: string;       // ISO date 'YYYY-MM-DD'
  description?: string;
}
