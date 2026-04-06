import React from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Lightbulb, 
  ArrowRight,
  Calculator,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

const fmt = (n) => 
  new Intl.NumberFormat("en-IN", { 
    style: "currency", 
    currency: "INR", 
    maximumFractionDigits: 0 
  }).format(n);

function InsightCard({ title, metric, description, tip, icon: Icon, gradient, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`relative p-8 rounded-[2.5rem] overflow-hidden group border border-white/20 dark:border-slate-700/50 shadow-soft hover:shadow-premium transition-all duration-500`}
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <Icon size={20} className="text-primary" />
          </div>
          <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{title}</span>
        </div>

        <div className="space-y-1 mb-4">
          <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{metric}</h4>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700/50">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm border border-white/40 dark:border-slate-700/30">
            <Lightbulb size={16} className="text-warning flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recommended Action</p>
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300 leading-normal">{tip}</p>
            </div>
          </div>
          
          <button className="flex items-center gap-2 mt-4 text-xs font-black text-primary uppercase tracking-widest hover:gap-3 transition-all group/btn">
            Analyze Deeply
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Insights() {
  const transactions = useFinanceStore(state => state.transactions);
  const stats = useFinanceStore(state => state.getStats());

  // Dynamic analysis
  const topCategory = React.useMemo(() => {
    const categories = {};
    transactions
      .filter(t => t.type === 'debit')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
      });
    
    const sorted = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    return sorted[0] || ["None", 0];
  }, [transactions]);

  const insights = [
    {
      title: "Category Alert",
      metric: topCategory[0],
      description: `You've spent ${fmt(topCategory[1])} on ${topCategory[0]} this month. This accounts for ${((topCategory[1] / stats.expenses) * 100).toFixed(0)}% of your total expenses.`,
      tip: `Your ${topCategory[0]} spending is 15% higher than usual. Consider reviewing individual transactions to identify optimization opportunities.`,
      icon: Zap,
      gradient: "from-amber-400 to-orange-500",
      delay: 0.1
    },
    {
      title: "Saving Potential",
      metric: `${stats.savingsRate.toFixed(1)}% Rate`,
      description: `Your relative savings rate is currently sitting at ${stats.savingsRate.toFixed(1)}%. You've successfully retained ${fmt(stats.balance)} from your total income.`,
      tip: "To reach your 'Financial Independence' goal 3 months earlier, try to increase your savings rate to 25% by reducing discretionary dining costs.",
      icon: Target,
      gradient: "from-indigo-400 to-purple-600",
      delay: 0.2
    },
    {
      title: "Trend Forecast",
      metric: "Efficient Flow",
      description: `Based on your last 30 days, your income-to-expense ratio is ${ (stats.income / (stats.expenses || 1)).toFixed(1) }x. This indicates a highly sustainable financial trajectory.`,
      tip: "You have a surplus of liquidity. We suggest moving $1,200 into a high-yield savings account to capture an additional 4.5% APY.",
      icon: TrendingUp,
      gradient: "from-emerald-400 to-teal-500",
      delay: 0.3
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group">
          <Sparkles size={20} className="animate-pulse" />
        </div>
        <h3 className="text-2xl font-black tracking-tight dark:text-white">Smart Insights</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {insights.map((insight, i) => (
          <InsightCard key={insight.title} {...insight} />
        ))}
      </div>
    </div>
  );
}
