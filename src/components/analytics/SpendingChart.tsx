import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { storageService } from '@/services/storage';
import { useMemo } from 'react';
import { format, subDays, startOfDay } from 'date-fns';

interface SpendingChartProps {
  data: Array<{ month: string; total: number }>;
}

export function SpendingChart({ data }: SpendingChartProps) {
  const dailySpendingData = useMemo(() => {
    // Get all expenses from storage (same source as Recent Expenses)
    const expenses = storageService.getExpenses();
    
    // Generate last 30 days
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = subDays(new Date(), 29 - i);
      return startOfDay(date);
    });

    // Calculate daily spending based on actual expense amounts
    const dailyData = last30Days.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd');
      
      // Filter expenses for this specific day
      const dayExpenses = expenses.filter(e => e.date.startsWith(dateStr));
      
      // Sum up all expense amounts for this day
      const total = dayExpenses.reduce((sum, e) => sum + e.amount, 0);
      
      return {
        date: format(date, 'MMM dd'),
        fullDate: dateStr,
        amount: total, // Total amount spent on this day
        count: dayExpenses.length, // Number of transactions
      };
    });

    return dailyData;
  }, []);

  const totalSpent = dailySpendingData.reduce((sum, day) => sum + day.amount, 0);
  const avgDaily = totalSpent / 30;
  const daysWithExpenses = dailySpendingData.filter(d => d.amount > 0).length;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-semibold text-foreground mb-1">{data.date}</p>
          <p className="text-sm text-muted-foreground">
            Amount: <span className="font-bold text-primary">${data.amount.toFixed(2)}</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {data.count} expense{data.count !== 1 ? 's' : ''}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Daily Spending Trend</CardTitle>
        <CardDescription>
          Last 30 days • Total: ${totalSpent.toFixed(2)} • Avg: ${avgDaily.toFixed(2)}/day • {daysWithExpenses} days with expenses
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart 
            data={dailySpendingData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              className="stroke-border" 
              opacity={0.3}
            />
            <XAxis 
              dataKey="date" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              tickLine={{ stroke: 'hsl(var(--border))' }}
              interval="preserveStartEnd"
              minTickGap={30}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              tickLine={{ stroke: 'hsl(var(--border))' }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ 
                paddingTop: '20px',
                fontSize: '14px',
              }}
              iconType="circle"
            />
            <Area 
              type="monotone" 
              dataKey="amount" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2.5}
              fill="url(#colorAmount)"
              name="Daily Spending ($)"
              animationDuration={1000}
              dot={false}
              activeDot={{ 
                r: 6, 
                fill: 'hsl(var(--primary))',
                stroke: 'hsl(var(--card))',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
