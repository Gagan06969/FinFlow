import React from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const fmt = (n) => 
  new Intl.NumberFormat("en-IN", { 
    style: "currency", 
    currency: "INR", 
    maximumFractionDigits: 0 
  }).format(n);

function Card({ title, value, change, icon: Icon, accent, delay }) {
  const isPositive = change >= 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 shadow-soft hover:shadow-premium transition-all duration-300 overflow-hidden"
    >
      {/* Decorative Gradient Background */}
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-all duration-500 scale-150"
        style={{ backgroundColor: accent }}
      />
      
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{title}</p>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {typeof value === 'number' ? fmt(value) : value}
          </h3>
        </div>
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          style={{ backgroundColor: accent }}
        >
          <Icon size={24} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-0.5 px-2 py-1 rounded-lg text-xs font-bold ${
          isPositive 
            ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" 
            : "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400"
        }`}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          <span>{Math.abs(change)}%</span>
        </div>
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">vs last month</span>
      </div>
    </motion.div>
  );
}

export default function SummaryCards() {
  const stats = useFinanceStore(state => state.getStats());

  const cardData = [
    { title: "Total Balance", value: stats.balance, change: 8.4, icon: Wallet, accent: "#6366f1" },
    { title: "Monthly Income", value: stats.income, change: 12.5, icon: TrendingUp, accent: "#10b981" },
    { title: "Total Expenses", value: stats.expenses, change: -3.2, icon: TrendingDown, accent: "#ef4444" },
    { title: "Savings Rate", value: `${stats.savingsRate.toFixed(1)}%`, change: 5.1, icon: Target, accent: "#f59e0b" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cardData.map((card, i) => (
        <Card key={card.title} {...card} delay={i * 0.1} />
      ))}
    </div>
  );
}
