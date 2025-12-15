import { PredictionResult, EXPENSE_CATEGORIES } from '@/types/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface PredictionCardProps {
  prediction: PredictionResult;
}

export function PredictionCard({ prediction }: PredictionCardProps) {
  const category = EXPENSE_CATEGORIES.find(c => c.id === prediction.category);
  const percentage = (prediction.predictedAmount / prediction.budgetLimit) * 100;
  const overspendAmount = prediction.predictedAmount - prediction.budgetLimit;

  return (
    <Card className={`${prediction.willOverspend ? 'border-warning' : 'border-success'}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <span className="text-2xl">{category?.icon}</span>
            <span>{category?.name}</span>
          </span>
          {prediction.willOverspend ? (
            <AlertTriangle className="h-5 w-5 text-warning" />
          ) : (
            <CheckCircle className="h-5 w-5 text-success" />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Predicted Spending</span>
            <span className={`font-semibold ${prediction.willOverspend ? 'text-warning' : 'text-success'}`}>
              ${prediction.predictedAmount.toFixed(2)}
            </span>
          </div>
          <Progress 
            value={Math.min(percentage, 100)} 
            className="h-2"
            indicatorClassName={prediction.willOverspend ? 'bg-warning' : 'bg-success'}
          />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Budget Limit</span>
            <span className="font-medium">${prediction.budgetLimit.toFixed(2)}</span>
          </div>
        </div>

        {prediction.willOverspend && (
          <div className="pt-3 border-t border-border">
            <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg">
              <TrendingUp className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-warning">Overspending Alert</p>
                <p className="text-muted-foreground mt-1">
                  You may exceed your budget by ${overspendAmount.toFixed(2)} this month.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="pt-2 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>{prediction.daysRemaining} days remaining</span>
            <span>{prediction.confidence}% confidence</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
