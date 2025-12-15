import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { storageService } from '@/services/storage';
import { predictionService } from '@/services/predictions';
import { llmService } from '@/services/llm';
import { SpendingChart } from '@/components/analytics/SpendingChart';
import { PredictionCard } from '@/components/analytics/PredictionCard';
import { BudgetCard } from '@/components/budget/BudgetCard';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertCircle,
  Sparkles,
  Loader2
} from 'lucide-react';
import { EXPENSE_CATEGORIES } from '@/types/types';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const [totalSpent, setTotalSpent] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [savingsRate, setSavingsRate] = useState(0);
  const [activeGoals, setActiveGoals] = useState(0);
  const [categorySummaries, setCategorySummaries] = useState<any[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [spendingTrend, setSpendingTrend] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<string>('');
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    const expenses = storageService.getExpenses();
    const budgets = storageService.getBudgets();
    const goals = storageService.getGoals();
    const settings = storageService.getSettings();

    const currentMonth = new Date().toISOString().slice(0, 7);
    const currentMonthExpenses = expenses.filter(e => e.date.startsWith(currentMonth));
    const monthTotal = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

    const currentMonthBudgets = budgets.filter(b => b.month === currentMonth);
    const totalBudget = currentMonthBudgets.reduce((sum, b) => sum + b.monthlyLimit, 0);

    const income = settings.monthlyIncome || 0;
    const savings = income > 0 ? ((income - monthTotal) / income) * 100 : 0;

    const incompleteGoals = goals.filter(g => g.currentAmount < g.targetAmount);

    setTotalSpent(monthTotal);
    setMonthlyBudget(totalBudget);
    setSavingsRate(savings);
    setActiveGoals(incompleteGoals.length);

    const summaries = predictionService.getCategorySummaries();
    setCategorySummaries(summaries);

    const preds = predictionService.predictOverspending();
    setPredictions(preds);

    const trend = predictionService.getSpendingTrend(6);
    setSpendingTrend(trend);
  };

  const generateAIInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const expenses = storageService.getExpenses();
      const settings = storageService.getSettings();
      const currentMonth = new Date().toISOString().slice(0, 7);
      const currentMonthExpenses = expenses.filter(e => e.date.startsWith(currentMonth));

      const categoryBreakdown = EXPENSE_CATEGORIES.map(cat => {
        const catExpenses = currentMonthExpenses.filter(e => e.category === cat.id);
        const amount = catExpenses.reduce((sum, e) => sum + e.amount, 0);
        return {
          category: cat.name,
          amount,
          percentage: totalSpent > 0 ? (amount / totalSpent) * 100 : 0,
        };
      }).filter(c => c.amount > 0);

      const insights = await llmService.generateSavingsSuggestions(
        settings.monthlyIncome,
        totalSpent,
        categoryBreakdown
      );

      setAiInsights(insights);
    } catch (error) {
      console.error('Error generating AI insights:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate AI insights. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const budgetPercentage = monthlyBudget > 0 ? (totalSpent / monthlyBudget) * 100 : 0;
  const overBudgetPredictions = predictions.filter(p => p.willOverspend);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Financial Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Track your spending, monitor budgets, and achieve your financial goals
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Spent (This Month)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {budgetPercentage.toFixed(1)}% of budget
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Monthly Budget</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${monthlyBudget.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              ${Math.max(0, monthlyBudget - totalSpent).toFixed(2)} remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Savings Rate</CardTitle>
            {savingsRate >= 0 ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${savingsRate >= 0 ? 'text-success' : 'text-destructive'}`}>
              {savingsRate.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Of monthly income
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals}</div>
            <p className="text-xs text-muted-foreground mt-1">
              In progress
            </p>
          </CardContent>
        </Card>
      </div>

      {overBudgetPredictions.length > 0 && (
        <Card className="border-warning">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <AlertCircle className="h-5 w-5" />
              Overspending Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Based on your current spending patterns, you may exceed your budget in {overBudgetPredictions.length} {overBudgetPredictions.length === 1 ? 'category' : 'categories'} this month.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {overBudgetPredictions.slice(0, 2).map((pred) => (
                <PredictionCard key={pred.category} prediction={pred} />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 xl:grid-cols-2">
        <SpendingChart data={spendingTrend} />

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>AI-Powered Insights</CardTitle>
            <Button 
              onClick={generateAIInsights} 
              disabled={isLoadingInsights}
              size="sm"
            >
              {isLoadingInsights ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Insights
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent>
            {aiInsights ? (
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-sm text-foreground">
                  {aiInsights}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Sparkles className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Click "Get Insights" to receive personalized savings suggestions</p>
                <p className="text-xs mt-2">Powered by AI analysis of your spending patterns</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {categorySummaries.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Budget Overview</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {categorySummaries.map((summary) => (
              <BudgetCard key={summary.category} summary={summary} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
