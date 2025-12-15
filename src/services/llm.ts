import { createParser } from 'eventsource-parser';

const APP_ID = import.meta.env.VITE_APP_ID || 'app-899hkozia0ox';
const LLM_API_URL = `https://api-integrations.appmedo.com/${APP_ID}/api-rLob8RdzAOl9/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse`;

interface LLMMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export const llmService = {
  async generateSavingsSuggestions(
    monthlyIncome: number,
    totalSpending: number,
    categoryBreakdown: Array<{ category: string; amount: number; percentage: number }>
  ): Promise<string> {
    const prompt = `As a financial advisor, analyze this spending data and provide 3-5 specific, actionable savings suggestions:

Monthly Income: $${monthlyIncome}
Total Monthly Spending: $${totalSpending}
Savings Rate: ${((monthlyIncome - totalSpending) / monthlyIncome * 100).toFixed(1)}%

Category Breakdown:
${categoryBreakdown.map(c => `- ${c.category}: $${c.amount} (${c.percentage.toFixed(1)}%)`).join('\n')}

Please provide:
1. Specific categories where spending can be reduced
2. Realistic reduction targets with dollar amounts
3. Practical tips for each category
4. Estimated monthly savings potential

Format your response as a clear, bulleted list.`;

    return this.streamGenerate([
      { role: 'user', parts: [{ text: prompt }] }
    ]);
  },

  async analyzeSpendingPatterns(
    expenses: Array<{ category: string; amount: number; date: string; description: string }>
  ): Promise<string> {
    const prompt = `Analyze these recent expenses and provide insights about spending patterns, habits, and potential concerns:

${expenses.slice(0, 20).map(e => 
  `- ${e.date}: ${e.category} - $${e.amount} (${e.description || 'No description'})`
).join('\n')}

Provide:
1. Key spending patterns you notice
2. Any concerning trends
3. Positive financial habits observed
4. Recommendations for improvement

Keep your analysis concise and actionable.`;

    return this.streamGenerate([
      { role: 'user', parts: [{ text: prompt }] }
    ]);
  },

  async generateBudgetRecommendations(
    monthlyIncome: number,
    currentBudgets: Array<{ category: string; limit: number }>
  ): Promise<string> {
    const prompt = `Based on a monthly income of $${monthlyIncome}, review these budget allocations and suggest improvements:

Current Budgets:
${currentBudgets.map(b => `- ${b.category}: $${b.limit}`).join('\n')}

Using the 50/30/20 rule (50% needs, 30% wants, 20% savings) as a guideline:
1. Evaluate if current allocations are reasonable
2. Suggest specific adjustments with amounts
3. Identify any missing important categories
4. Recommend a savings target

Provide practical, specific recommendations.`;

    return this.streamGenerate([
      { role: 'user', parts: [{ text: prompt }] }
    ]);
  },

  async streamGenerate(messages: LLMMessage[]): Promise<string> {
    const response = await fetch(LLM_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-App-Id': APP_ID,
      },
      body: JSON.stringify({
        contents: messages,
      }),
    });

    if (!response.ok) {
      throw new Error(`LLM API error: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Response body is not readable');
    }

    let fullText = '';
    const decoder = new TextDecoder();

    const parser = createParser({
      onEvent: (event) => {
        if (event.data) {
          try {
            const data = JSON.parse(event.data);
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              fullText += text;
            }
          } catch (e) {
            console.error('Error parsing SSE event:', e);
          }
        }
      }
    });

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        parser.feed(chunk);
      }
    } finally {
      reader.releaseLock();
    }

    return fullText || 'Unable to generate suggestions at this time.';
  },
};
