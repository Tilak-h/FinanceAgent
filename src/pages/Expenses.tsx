import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExpenseForm } from '@/components/expense/ExpenseForm';
import { ExpenseList } from '@/components/expense/ExpenseList';
import { storageService } from '@/services/storage';
import type { Expense } from '@/types/types';
import { useToast } from '@/hooks/use-toast';
import { Receipt } from 'lucide-react';

export default function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    const data = storageService.getExpenses();
    setExpenses(data);
  };

  const handleAddExpense = (data: { amount: number; category: string; description: string }) => {
    const expense: Expense = {
      id: crypto.randomUUID(),
      amount: data.amount,
      category: data.category,
      description: data.description,
      date: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    storageService.addExpense(expense);
    loadExpenses();

    toast({
      title: 'Expense Added',
      description: `Successfully recorded $${data.amount.toFixed(2)} expense.`,
    });
  };

  const handleDeleteExpense = (id: string) => {
    storageService.deleteExpense(id);
    loadExpenses();

    toast({
      title: 'Expense Deleted',
      description: 'The expense has been removed.',
    });
  };

  const currentMonthExpenses = expenses.filter(e => 
    e.date.startsWith(new Date().toISOString().slice(0, 7))
  );

  const totalThisMonth = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Expense Tracking</h1>
        <p className="text-muted-foreground mt-1">
          Record and manage your daily expenses
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                Add New Expense
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseForm onSubmit={handleAddExpense} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Expenses</span>
                  <span className="text-sm font-medium">{currentMonthExpenses.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Amount</span>
                  <span className="text-lg font-bold text-primary">
                    ${totalThisMonth.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
