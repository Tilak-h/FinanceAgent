import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { storageService } from '@/services/storage';
import { useToast } from '@/hooks/use-toast';
import { Settings as SettingsIcon, Save } from 'lucide-react';

const formSchema = z.object({
  monthlyIncome: z.string().min(1, 'Monthly income is required').refine(
    (val) => !Number.isNaN(Number.parseFloat(val)) && Number.parseFloat(val) >= 0,
    'Monthly income must be a positive number'
  ),
  alertThreshold: z.string().min(1, 'Alert threshold is required').refine(
    (val) => {
      const num = Number.parseFloat(val);
      return !Number.isNaN(num) && num >= 0 && num <= 100;
    },
    'Alert threshold must be between 0 and 100'
  ),
});

export default function Settings() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      monthlyIncome: '',
      alertThreshold: '',
    },
  });

  useEffect(() => {
    const settings = storageService.getSettings();
    form.reset({
      monthlyIncome: settings.monthlyIncome.toString(),
      alertThreshold: settings.alertThreshold.toString(),
    });
  }, [form]);

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const settings = storageService.getSettings();
      storageService.saveSettings({
        ...settings,
        monthlyIncome: Number.parseFloat(values.monthlyIncome),
        alertThreshold: Number.parseFloat(values.alertThreshold),
      });

      toast({
        title: 'Settings Saved',
        description: 'Your preferences have been updated successfully.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your financial preferences and alert settings
        </p>
      </div>

      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              Financial Settings
            </CardTitle>
            <CardDescription>
              Configure your income and budget alert preferences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="monthlyIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Monthly Income</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Your total monthly income after taxes. This helps calculate your savings rate.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="alertThreshold"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget Alert Threshold (%)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="1"
                          placeholder="80"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Receive alerts when you reach this percentage of your budget (0-100).
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={isSubmitting}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>About This App</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Data Storage</h3>
              <p className="text-sm text-muted-foreground">
                All your financial data is stored locally in your browser. Your information never leaves your device, ensuring complete privacy and security.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI-Powered Insights</h3>
              <p className="text-sm text-muted-foreground">
                This app uses advanced AI to analyze your spending patterns and provide personalized savings suggestions. The AI insights feature requires an internet connection.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Predictive Analytics</h3>
              <p className="text-sm text-muted-foreground">
                The overspending prediction feature uses your historical spending data to forecast potential budget overruns, helping you stay on track with your financial goals.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
