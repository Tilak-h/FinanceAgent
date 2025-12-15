import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GoalForm } from '@/components/goal/GoalForm';
import { GoalCard } from '@/components/goal/GoalCard';
import { storageService } from '@/services/storage';
import type { FinancialGoal } from '@/types/types';
import { useToast } from '@/hooks/use-toast';
import { Target, Trophy } from 'lucide-react';

export default function Goals() {
  const [goals, setGoals] = useState<FinancialGoal[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = () => {
    const data = storageService.getGoals();
    setGoals(data);
  };

  const handleAddGoal = (data: { name: string; targetAmount: number; deadline: string }) => {
    const goal: FinancialGoal = {
      id: crypto.randomUUID(),
      name: data.name,
      targetAmount: data.targetAmount,
      currentAmount: 0,
      deadline: data.deadline,
      createdAt: new Date().toISOString(),
    };

    storageService.addGoal(goal);
    loadGoals();

    toast({
      title: 'Goal Created',
      description: `Your goal "${data.name}" has been created.`,
    });
  };

  const handleDeleteGoal = (id: string) => {
    storageService.deleteGoal(id);
    loadGoals();

    toast({
      title: 'Goal Deleted',
      description: 'The goal has been removed.',
    });
  };

  const handleAddProgress = (id: string, amount: number) => {
    const goal = goals.find(g => g.id === id);
    if (goal) {
      const newAmount = goal.currentAmount + amount;
      storageService.updateGoal(id, { currentAmount: newAmount });
      loadGoals();

      toast({
        title: 'Progress Updated',
        description: `Added $${amount.toFixed(2)} to your goal.`,
      });
    }
  };

  const activeGoals = goals.filter(g => g.currentAmount < g.targetAmount);
  const completedGoals = goals.filter(g => g.currentAmount >= g.targetAmount);
  const totalTargetAmount = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalCurrentAmount = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Financial Goals</h1>
        <p className="text-muted-foreground mt-1">
          Set and track your savings goals
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Create New Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GoalForm onSubmit={handleAddGoal} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Goals</span>
                  <span className="text-sm font-medium">{goals.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Completed</span>
                  <span className="text-sm font-medium text-success">{completedGoals.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">In Progress</span>
                  <span className="text-sm font-medium text-primary">{activeGoals.length}</span>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Overall</span>
                    <span className="text-sm font-medium">{overallProgress.toFixed(1)}%</span>
                  </div>
                  <div className="text-lg font-bold text-primary">
                    ${totalCurrentAmount.toFixed(2)} / ${totalTargetAmount.toFixed(2)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {activeGoals.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Active Goals</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {activeGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                    onAddProgress={handleAddProgress}
                  />
                ))}
              </div>
            </div>
          )}

          {completedGoals.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="h-5 w-5 text-success" />
                <h2 className="text-xl font-semibold">Completed Goals</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {completedGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                    onAddProgress={handleAddProgress}
                  />
                ))}
              </div>
            </div>
          )}

          {goals.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">
                  No financial goals yet. Create your first goal to start saving!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
