import { CategorySummary, EXPENSE_CATEGORIES } from '@/types/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

interface BudgetCardProps {
  summary: CategorySummary;
}

export function BudgetCard({ summary }: BudgetCardProps) {
  const category = EXPENSE_CATEGORIES.find(c => c.id === summary.category);
  const isOverBudget = summary.percentage > 100;
  const isNearLimit = summary.percentage > 80 && summary.percentage <= 100;
  const remaining = Math.max(0, summary.budget - summary.spent);

  const getStatusColor = () => {
    if (isOverBudget) return 'text-destructive';
    if (isNearLimit) return 'text-warning';
    return 'text-success';
  };

  const getStatusIcon = () => {
    if (isOverBudget) return <AlertCircle className="h-5 w-5 text-destructive" />;
    if (isNearLimit) return <TrendingUp className="h-5 w-5 text-warning" />;
    return <CheckCircle className="h-5 w-5 text-success" />;
  };

  const getProgressColor = () => {
    if (isOverBudget) return 'bg-destructive';
    if (isNearLimit) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <span className="text-2xl">{category?.icon}</span>
            <span>{category?.name}</span>
          </span>
          {getStatusIcon()}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Spent</span>
          <span className={`font-semibold ${getStatusColor()}`}>
            ${summary.spent.toFixed(2)}
          </span>
        </div>
        <Progress 
          value={Math.min(summary.percentage, 100)} 
          className="h-2"
          indicatorClassName={getProgressColor()}
        />
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Budget</span>
          <span className="font-medium">${summary.budget.toFixed(2)}</span>
        </div>
        <div className="pt-2 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {isOverBudget ? 'Over budget' : 'Remaining'}
            </span>
            <span className={`text-sm font-semibold ${getStatusColor()}`}>
              {isOverBudget ? '-' : ''}${Math.abs(remaining).toFixed(2)}
            </span>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {summary.percentage.toFixed(1)}% of budget used
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
