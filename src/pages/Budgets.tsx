import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BudgetForm } from '@/components/budget/BudgetForm';
import { BudgetCard } from '@/components/budget/BudgetCard';
import { PredictionCard } from '@/components/analytics/PredictionCard';
import { storageService } from '@/services/storage';
import { predictionService } from '@/services/predictions';
import type { Budget } from '@/types/types';
import { useToast } from '@/hooks/use-toast';
import { Target, TrendingUp } from 'lucide-react';

export default function Budgets() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categorySummaries, setCategorySummaries] = useState<any[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = () => {
    const data = storageService.getBudgets();
    const currentMonth = new Date().toISOString().slice(0, 7);
    const currentMonthBudgets = data.filter(b => b.month === currentMonth);
    setBudgets(currentMonthBudgets);

    const summaries = predictionService.getCategorySummaries();
    setCategorySummaries(summaries);

    const preds = predictionService.predictOverspending();
    setPredictions(preds);
  };

  const handleAddBudget = (data: { category: string; monthlyLimit: number }) => {
    const budget: Budget = {
      id: crypto.randomUUID(),
      category: data.category,
      monthlyLimit: data.monthlyLimit,
      month: new Date().toISOString().slice(0, 7),
      createdAt: new Date().toISOString(),
    };

    storageService.addBudget(budget);
    loadBudgets();

    toast({
      title: 'Budget Set',
      description: `Budget of $${data.monthlyLimit.toFixed(2)} set for this category.`,
    });
  };

  const existingCategories = budgets.map(b => b.category);
  const totalBudget = budgets.reduce((sum, b) => sum + b.monthlyLimit, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Budget Management</h1>
        <p className="text-muted-foreground mt-1">
          Set monthly budgets and track your spending limits
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Set Budget
              </CardTitle>
            </CardHeader>
            <CardContent>
              <BudgetForm 
                onSubmit={handleAddBudget} 
                existingCategories={existingCategories}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Total Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                ${totalBudget.toFixed(2)}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Across {budgets.length} {budgets.length === 1 ? 'category' : 'categories'}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {predictions.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Spending Predictions</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {predictions.map((pred) => (
                  <PredictionCard key={pred.category} prediction={pred} />
                ))}
              </div>
            </div>
          )}

          {categorySummaries.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Current Month Progress</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {categorySummaries.map((summary) => (
                  <BudgetCard key={summary.category} summary={summary} />
                ))}
              </div>
            </div>
          )}

          {budgets.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">
                  No budgets set for this month. Start by setting a budget for a category.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
