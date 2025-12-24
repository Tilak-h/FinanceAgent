const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export const chatbotService = {
  async sendMessage(messages: ChatMessage[], userContext?: {
    totalSpent?: number;
    monthlyBudget?: number;
    expenses?: any[];
    budgets?: any[];
    goals?: any[];
  }): Promise<string> {
    const systemPrompt = `You are a helpful financial assistant for FinanceAgent, a personal finance and budgeting application. 

Your role is to:
- Help users understand their spending patterns
- Provide budgeting advice and tips
- Answer questions about personal finance
- Explain features of the FinanceAgent app
- Give personalized recommendations based on their financial data

${userContext ? `
Current User Financial Context:
- Total Spent This Month: $${userContext.totalSpent?.toFixed(2) || '0.00'}
- Monthly Budget: $${userContext.monthlyBudget?.toFixed(2) || '0.00'}
- Number of Expenses: ${userContext.expenses?.length || 0}
- Active Budgets: ${userContext.budgets?.length || 0}
- Financial Goals: ${userContext.goals?.length || 0}
` : ''}

Be friendly, concise, and actionable. Use emojis occasionally to make responses engaging.`;

    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(m => ({ role: m.role, content: m.content }))
    ];

    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 1024,
          top_p: 1,
          stream: false,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';
    } catch (error) {
      console.error('Chatbot error:', error);
      throw error;
    }
  },

  async streamMessage(
    messages: ChatMessage[],
    onChunk: (text: string) => void,
    userContext?: {
      totalSpent?: number;
      monthlyBudget?: number;
      expenses?: any[];
      budgets?: any[];
      goals?: any[];
    }
  ): Promise<void> {
    const systemPrompt = `You are a helpful financial assistant for FinanceAgent, a personal finance and budgeting application. 

Your role is to:
- Help users understand their spending patterns
- Provide budgeting advice and tips
- Answer questions about personal finance
- Explain features of the FinanceAgent app
- Give personalized recommendations based on their financial data

${userContext ? `
Current User Financial Context:
- Total Spent This Month: $${userContext.totalSpent?.toFixed(2) || '0.00'}
- Monthly Budget: $${userContext.monthlyBudget?.toFixed(2) || '0.00'}
- Number of Expenses: ${userContext.expenses?.length || 0}
- Active Budgets: ${userContext.budgets?.length || 0}
- Financial Goals: ${userContext.goals?.length || 0}
` : ''}

Be friendly, concise, and actionable. Use emojis occasionally to make responses engaging.`;

    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map(m => ({ role: m.role, content: m.content }))
    ];

    try {
      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: apiMessages,
          temperature: 0.7,
          max_tokens: 1024,
          top_p: 1,
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Response body is not readable');
      }

      const decoder = new TextDecoder();

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n').filter(line => line.trim() !== '');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') continue;

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  onChunk(content);
                }
              } catch (e) {
                console.error('Error parsing SSE chunk:', e);
              }
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch (error) {
      console.error('Chatbot streaming error:', error);
      throw error;
    }
  },
};
