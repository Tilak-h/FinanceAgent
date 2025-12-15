import type { Expense, Budget, PredictionResult, CategorySummary } from '@/types/types';
import { storageService } from './storage';

export const predictionService = {
  predictOverspending(category?: string): PredictionResult[] {
    const expenses = storageService.getExpenses();
    const budgets = storageService.getBudgets();
    const currentMonth = new Date().toISOString().slice(0, 7);
    
    const currentMonthExpenses = expenses.filter(e => 
      e.date.startsWith(currentMonth)
    );

    const currentMonthBudgets = budgets.filter(b => b.month === currentMonth);

    if (currentMonthBudgets.length === 0) {
      return [];
    }

    const now = new Date();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const daysPassed = now.getDate();
    const daysRemaining = daysInMonth - daysPassed;

    const predictions: PredictionResult[] = [];

    for (const budget of currentMonthBudgets) {
      if (category && budget.category !== category) continue;

      const categoryExpenses = currentMonthExpenses.filter(
        e => e.category === budget.category
      );

      const totalSpent = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
      const dailyAverage = totalSpent / daysPassed;
      const predictedTotal = dailyAverage * daysInMonth;

      const willOverspend = predictedTotal > budget.monthlyLimit;
      const confidence = Math.min(daysPassed / daysInMonth, 0.95);

      predictions.push({
        willOverspend,
        predictedAmount: Math.round(predictedTotal * 100) / 100,
        budgetLimit: budget.monthlyLimit,
        daysRemaining,
        category: budget.category,
        confidence: Math.round(confidence * 100),
      });
    }

    return predictions.sort((a, b) => {
      if (a.willOverspend && !b.willOverspend) return -1;
      if (!a.willOverspend && b.willOverspend) return 1;
      return (b.predictedAmount / b.budgetLimit) - (a.predictedAmount / a.budgetLimit);
    });
  },

  getCategorySummaries(): CategorySummary[] {
    const expenses = storageService.getExpenses();
    const budgets = storageService.getBudgets();
    const currentMonth = new Date().toISOString().slice(0, 7);

    const currentMonthExpenses = expenses.filter(e => 
      e.date.startsWith(currentMonth)
    );

    const currentMonthBudgets = budgets.filter(b => b.month === currentMonth);

    const summaries: CategorySummary[] = currentMonthBudgets.map(budget => {
      const categoryExpenses = currentMonthExpenses.filter(
        e => e.category === budget.category
      );
      const spent = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
      const percentage = budget.monthlyLimit > 0 
        ? (spent / budget.monthlyLimit) * 100 
        : 0;

      return {
        category: budget.category,
        spent: Math.round(spent * 100) / 100,
        budget: budget.monthlyLimit,
        percentage: Math.round(percentage * 100) / 100,
      };
    });

    return summaries.sort((a, b) => b.percentage - a.percentage);
  },

  getSpendingTrend(months: number = 6): { month: string; total: number }[] {
    const expenses = storageService.getExpenses();
    const monthlyTotals = new Map<string, number>();

    for (const expense of expenses) {
      const month = expense.date.slice(0, 7);
      monthlyTotals.set(month, (monthlyTotals.get(month) || 0) + expense.amount);
    }

    const sortedMonths = Array.from(monthlyTotals.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, months)
      .reverse();

    return sortedMonths.map(([month, total]) => ({
      month,
      total: Math.round(total * 100) / 100,
    }));
  },

  getAverageMonthlySpending(): number {
    const trend = this.getSpendingTrend(6);
    if (trend.length === 0) return 0;
    const total = trend.reduce((sum, t) => sum + t.total, 0);
    return Math.round((total / trend.length) * 100) / 100;
  },
};
