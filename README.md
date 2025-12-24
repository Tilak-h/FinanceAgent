# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-899hkozia0ox

# 💰 Personal Finance & Budgeting Agent

An intelligent financial management tool that helps users track expenses, predict overspending, and optimize their budget through dynamic monitoring and personalized recommendations.

## ✨ Features

- **📊 Expense Tracking**: Record and categorize daily expenses with visual spending history and patterns
- **🔮 Overspending Prediction**: AI-powered analysis to forecast potential budget overruns with early warnings
- **💡 Savings Plan Suggestions**: Personalized savings recommendations based on income and spending patterns
- **🤖 Agentic Behavior**: 
  - Learns from user spending habits
  - Sets and tracks monthly financial goals
  - Sends alerts before budget thresholds are reached
  - Dynamically adjusts plans based on changing financial situations
- **🔐 User Authentication**: Secure login and signup with profile management
- **👥 Admin Panel**: Administrative dashboard for user management
- **🌓 Dark Mode**: Built-in dark mode support for comfortable viewing

## 🎨 Design

- **Color Scheme**: Professional blue (#2C5F8D) paired with fresh green (#4CAF50) for savings and warm orange (#FF9800) for alerts
- **Visual Style**: Smooth rounded corners, subtle card shadows, clean charts with gradient fills, minimalist outlined icons
- **Layout**: Dashboard-style card layout with key metrics prominently displayed

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- npm ≥ 10
- Supabase account (for backend services)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tilak-h/FinanceAgent-App.git
   cd FinanceAgent-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` with your Supabase credentials:
   ```env
   VITE_APP_ID=your-app-id-here
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
   ```

4. **Set up Supabase database**
   
   Run the migration files in your Supabase project:
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Run the migration files from `supabase/migrations/` in order

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── common/       # Common components (Header, Footer, etc.)
│   │   └── features/     # Feature-specific components
│   ├── pages/            # Page components
│   ├── contexts/         # React contexts (Auth, Theme)
│   ├── db/               # Database configuration and API
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── services/         # External services
│   ├── types/            # TypeScript type definitions
│   └── routes.tsx        # Route configuration
├── supabase/
│   └── migrations/       # Database migration files
├── public/               # Static assets
├── .env.example          # Environment variables template
└── README.md             # This file
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **State Management**: React Context + Hooks
- **Routing**: React Router v6
- **Charts**: Recharts
- **Icons**: Lucide React

## 🔒 Security

- Environment variables are excluded from version control
- Supabase Row Level Security (RLS) policies protect user data
- Secure authentication with JWT tokens
- Admin-only routes protected with role-based access control

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type check
npm run type-check
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Miaoda](https://miaoda.baidu.com) - AI-powered development platform
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Backend powered by [Supabase](https://supabase.com)

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Note**: Remember to never commit your `.env` file to version control. Always use `.env.example` as a template.
