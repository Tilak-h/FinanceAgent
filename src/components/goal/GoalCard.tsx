import { FinancialGoal } from '@/types/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Target, Trash2, Plus } from 'lucide-react';
import { format } from 'date-fns';

interface GoalCardProps {
  goal: FinancialGoal;
  onDelete: (id: string) => void;
  onAddProgress: (id: string, amount: number) => void;
}

export function GoalCard({ goal, onDelete, onAddProgress }: GoalCardProps) {
  const percentage = (goal.currentAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.currentAmount;
  const isCompleted = goal.currentAmount >= goal.targetAmount;

  const handleAddProgress = () => {
    const amount = window.prompt('Enter amount to add to this goal:');
    if (amount && !Number.isNaN(Number.parseFloat(amount))) {
      onAddProgress(goal.id, Number.parseFloat(amount));
    }
  };

  return (
    <Card className={`${isCompleted ? 'border-success' : ''}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <span>{goal.name}</span>
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(goal.id)}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className={`font-semibold ${isCompleted ? 'text-success' : 'text-foreground'}`}>
              ${goal.currentAmount.toFixed(2)} / ${goal.targetAmount.toFixed(2)}
            </span>
          </div>
          <Progress 
            value={Math.min(percentage, 100)} 
            className="h-2"
            indicatorClassName={isCompleted ? 'bg-success' : 'bg-primary'}
          />
          <div className="text-xs text-muted-foreground">
            {percentage.toFixed(1)}% complete
          </div>
        </div>

        {!isCompleted && (
          <div className="pt-2 border-t border-border">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-muted-foreground">Remaining</span>
              <span className="font-medium">${remaining.toFixed(2)}</span>
            </div>
            <Button 
              onClick={handleAddProgress} 
              size="sm" 
              className="w-full"
              variant="outline"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Progress
            </Button>
          </div>
        )}

        {isCompleted && (
          <div className="pt-2 border-t border-border">
            <div className="p-3 bg-success/10 rounded-lg text-center">
              <p className="text-sm font-medium text-success">🎉 Goal Achieved!</p>
            </div>
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          Target date: {format(new Date(goal.deadline), 'MMM d, yyyy')}
        </div>
      </CardContent>
    </Card>
  );
}
