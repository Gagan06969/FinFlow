import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { useFinanceStore } from '../../store/useFinanceStore';
import { BALANCE_TREND, CATEGORY_COLORS } from '../../data/mockData';
import { motion } from 'framer-motion';

const fmt = (n) => 
  new Intl.NumberFormat("en-IN", { 
    style: "currency", 
    currency: "INR", 
    maximumFractionDigits: 0 
  }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 p-4 border border-slate-100 dark:border-slate-700 shadow-premium rounded-2xl">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-1 tracking-wider">{label}</p>
        <p className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">{fmt(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function FinancialCharts({ type }) {
  const transactions = useFinanceStore(state => state.transactions);

  if (type === 'main') {
    return (
      <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 shadow-soft h-[450px] relative overflow-hidden group">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight dark:text-white">Revenue Growth</h3>
            <p className="text-sm font-medium text-slate-400 dark:text-slate-500">6-month financial performance</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Balance</span>
            </div>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={BALANCE_TREND} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="#6366f1" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  // Breakdown Chart
  const expenseData = React.useMemo(() => {
    const categories = {};
    transactions
      .filter(t => t.type === 'debit')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
      });
    
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 shadow-soft h-[450px] flex flex-col">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold tracking-tight dark:text-white">Spending</h3>
        <p className="text-sm font-medium text-slate-400 dark:text-slate-500">Categorical distribution</p>
      </div>

      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={8}
              dataKey="value"
              animationDuration={1500}
            >
              {expenseData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={CATEGORY_COLORS[entry.name] || '#CBD5E1'} 
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip 
              formatter={(v) => fmt(v)}
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
                padding: '12px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total</p>
          <p className="text-2xl font-black text-slate-900 dark:text-white">
            {fmt(expenseData.reduce((acc, curr) => acc + curr.value, 0))}
          </p>
        </div>
      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-2 gap-2 mt-4 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
        {expenseData.map((entry, i) => (
          <div key={i} className="flex items-center gap-2">
            <span 
              className="w-2.5 h-2.5 rounded-full" 
              style={{ backgroundColor: CATEGORY_COLORS[entry.name] }} 
            />
            <span className="text-xs font-bold text-slate-500 truncate">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
