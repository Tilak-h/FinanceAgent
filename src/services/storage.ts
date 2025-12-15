import type { Expense, Budget, FinancialGoal, UserSettings } from '@/types/types';

const STORAGE_KEYS = {
  USER_ID: 'finance_user_id',
  EXPENSES: 'finance_expenses',
  BUDGETS: 'finance_budgets',
  GOALS: 'finance_goals',
  SETTINGS: 'finance_settings',
} as const;

function getUserId(): string {
  let userId = localStorage.getItem(STORAGE_KEYS.USER_ID);
  if (!userId) {
    userId = crypto.randomUUID();
    localStorage.setItem(STORAGE_KEYS.USER_ID, userId);
  }
  return userId;
}

export const storageService = {
  getUserId,

  getExpenses(): Expense[] {
    const data = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return data ? JSON.parse(data) : [];
  },

  saveExpenses(expenses: Expense[]): void {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  },

  addExpense(expense: Expense): void {
    const expenses = this.getExpenses();
    expenses.unshift(expense);
    this.saveExpenses(expenses);
  },

  updateExpense(id: string, updates: Partial<Expense>): void {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(e => e.id === id);
    if (index !== -1) {
      expenses[index] = { ...expenses[index], ...updates };
      this.saveExpenses(expenses);
    }
  },

  deleteExpense(id: string): void {
    const expenses = this.getExpenses();
    this.saveExpenses(expenses.filter(e => e.id !== id));
  },

  getBudgets(): Budget[] {
    const data = localStorage.getItem(STORAGE_KEYS.BUDGETS);
    return data ? JSON.parse(data) : [];
  },

  saveBudgets(budgets: Budget[]): void {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  },

  addBudget(budget: Budget): void {
    const budgets = this.getBudgets();
    const existingIndex = budgets.findIndex(
      b => b.category === budget.category && b.month === budget.month
    );
    if (existingIndex !== -1) {
      budgets[existingIndex] = budget;
    } else {
      budgets.push(budget);
    }
    this.saveBudgets(budgets);
  },

  deleteBudget(id: string): void {
    const budgets = this.getBudgets();
    this.saveBudgets(budgets.filter(b => b.id !== id));
  },

  getGoals(): FinancialGoal[] {
    const data = localStorage.getItem(STORAGE_KEYS.GOALS);
    return data ? JSON.parse(data) : [];
  },

  saveGoals(goals: FinancialGoal[]): void {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
  },

  addGoal(goal: FinancialGoal): void {
    const goals = this.getGoals();
    goals.push(goal);
    this.saveGoals(goals);
  },

  updateGoal(id: string, updates: Partial<FinancialGoal>): void {
    const goals = this.getGoals();
    const index = goals.findIndex(g => g.id === id);
    if (index !== -1) {
      goals[index] = { ...goals[index], ...updates };
      this.saveGoals(goals);
    }
  },

  deleteGoal(id: string): void {
    const goals = this.getGoals();
    this.saveGoals(goals.filter(g => g.id !== id));
  },

  getSettings(): UserSettings {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : {
      monthlyIncome: 0,
      currency: 'USD',
      alertThreshold: 80,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  saveSettings(settings: UserSettings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
      ...settings,
      updatedAt: new Date().toISOString(),
    }));
  },
};
