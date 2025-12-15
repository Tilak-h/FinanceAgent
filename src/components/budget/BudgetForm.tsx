import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EXPENSE_CATEGORIES } from '@/types/types';
import { Target } from 'lucide-react';

const formSchema = z.object({
  category: z.string().min(1, 'Category is required'),
  monthlyLimit: z.string().min(1, 'Budget limit is required').refine(
    (val) => !Number.isNaN(Number.parseFloat(val)) && Number.parseFloat(val) > 0,
    'Budget must be a positive number'
  ),
});

interface BudgetFormProps {
  onSubmit: (data: { category: string; monthlyLimit: number }) => void;
  existingCategories?: string[];
}

export function BudgetForm({ onSubmit, existingCategories = [] }: BudgetFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableCategories = EXPENSE_CATEGORIES.filter(
    cat => !existingCategories.includes(cat.id)
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: availableCategories[0]?.id || '',
      monthlyLimit: '',
    },
  });

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      onSubmit({
        category: values.category,
        monthlyLimit: Number.parseFloat(values.monthlyLimit),
      });
      form.reset({
        category: availableCategories[0]?.id || '',
        monthlyLimit: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (availableCategories.length === 0) {
    return (
      <div className="text-center py-6 text-muted-foreground">
        All categories have budgets set for this month.
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {availableCategories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="monthlyLimit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Monthly Budget Limit</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          <Target className="mr-2 h-4 w-4" />
          Set Budget
        </Button>
      </form>
    </Form>
  );
}
