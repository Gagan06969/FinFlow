# FinFlow | Premium Finance Dashboard

FinFlow is a high-polish, production-ready Finance Dashboard built with React and Tailwind CSS. It features dynamic data visualization, role-based UI simulation, and a premium UX designed for modern fintech applications.

![Dashboard Mockup](file:///C:/Users/91932/.gemini/antigravity/brain/a4dcb39d-ff57-4c8a-94f0-a68f9565b990/finance_dashboard_mockup_1775489034729.png)

## 🚀 Key Features

### 1. Dashboard Overview
- **Dynamic Summary Cards**: Real-time tracking of Total Balance, Income, Expenses, and Savings Rate.
- **Time-Based Visualization**: Interactive Balance Trend area chart using **Recharts**.
- **Categorical Breakdown**: Doughnut chart showing spending distribution across categories.

### 2. Advanced Transactions Management
- **Full CRUD**: Add, edit, and delete transactions (Admin only).
- **Search & Filter**: Real-time search by description and filtering by category or transaction type.
- **Sorting**: Multi-column sorting for dates and amounts.
- **CSV Export**: One-click export of the current transaction list.

### 3. Role-Based UI (RBAC Simulation)
- **Admin vs. Viewer**: Toggle roles in the navbar to see the UI adapt. 
- **Admin**: Full access to all controls and transaction management.
- **Viewer**: Read-only access; action buttons and "Add Transaction" controls are hidden.

### 4. Smart AI-Style Insights
- Dynamic analysis of spending patterns.
- High-impact visual cards highlighting the highest spending category and financial forecasts.

### 5. Technical Excellence
- **State Management**: Implemented with **Zustand** for a lightweight, reactive store.
- **Persistence**: Integrated with **Local Storage** to keep your data synced across sessions.
- **Responsive Design**: Mobile-first architecture with a specialized card-view for small screens.
- **Animations**: Fluid transitions and micro-interactions powered by **Framer Motion**.
- **Dark Mode**: Native dark mode support with a hardware-accelerated toggle.

## 🛠️ Tech Stack
- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS (Vanilla)
- **Icons**: Lucide React
- **Charts**: Recharts
- **State**: Zustand + Persist Middleware
- **Animations**: Framer Motion

## 📦 Setup Instructions

1. **Clone/Download** the repository.
2. **Install Dependencies**:
   ```powershell
   npm install
   ```
3. **Run Development Server**:
   ```powershell
   npm run dev
   ```
4. **Build for Production**:
   ```powershell
   npm run build
   ```

## 📐 Design Philosophy
The dashboard follows a **modern minimalists** aesthetic with:
- **Rupee (INR)** currency formatting throughout.
- **Glassmorphic** navigation and cards.
- **3XL border rounding** and subtle shadows for a premium "Apple/Stripe" feel.
- **High visual hierarchy** using Indigo, Emerald, and Rose accents.

---
**Developed with attention to detail and performance.**
