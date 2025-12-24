export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  category: string;
  monthlyLimit: number;
  month: string;
  createdAt: string;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  createdAt: string;
}

export interface UserSettings {
  monthlyIncome: number;
  currency: string;
  alertThreshold: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategorySummary {
  category: string;
  spent: number;
  budget: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  total: number;
}

export interface PredictionResult {
  willOverspend: boolean;
  predictedAmount: number;
  budgetLimit: number;
  daysRemaining: number;
  category?: string;
  confidence: number;
}

export interface SavingsSuggestion {
  category: string;
  currentSpending: number;
  suggestedReduction: number;
  potentialSavings: number;
  tips: string[];
}

export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface PublicProfile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
}

export const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍔' },
  { id: 'transport', name: 'Transportation', icon: '🚗' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
  { id: 'bills', name: 'Bills & Utilities', icon: '💡' },
  { id: 'health', name: 'Healthcare', icon: '⚕️' },
  { id: 'education', name: 'Education', icon: '📚' },
  { id: 'other', name: 'Other', icon: '📦' },
] as const;
