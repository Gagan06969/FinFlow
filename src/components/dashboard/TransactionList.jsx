import React, { useState } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Plus, 
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES } from '../../data/mockData';
import TransactionModal from './TransactionModal';

const fmt = (n) => 
  new Intl.NumberFormat("en-IN", { 
    style: "currency", 
    currency: "INR" 
  }).format(n);

const StatusBadge = ({ status }) => {
  const styles = {
    completed: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/10",
    pending: "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-amber-100 dark:border-amber-500/10",
    failed: "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border-rose-100 dark:border-rose-500/10"
  };
  
  const icons = {
    completed: <CheckCircle2 size={14} />,
    pending: <Clock size={14} />,
    failed: <XCircle size={14} />
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border capitalize ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
};

export default function TransactionList() {
  const role = useFinanceStore((state) => state.role);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const filters = useFinanceStore((state) => state.filters);
  const setFilters = useFinanceStore((state) => state.setFilters);
  const setSortConfig = useFinanceStore((state) => state.setSortConfig);
  const searchQuery = useFinanceStore((state) => state.searchQuery);
  const setSearchQuery = useFinanceStore((state) => state.setSearchQuery);
  const transactions = useFinanceStore((state) => state.getFilteredTransactions());

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleExport = () => {
    const headers = ["Date", "Description", "Category", "Type", "Amount", "Status"];
    const csvContent = [
      headers.join(","),
      ...transactions.map(t => [
        t.date,
        `"${t.description}"`,
        t.category,
        t.type,
        t.amount,
        t.status
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "transactions_export.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black tracking-tight dark:text-white">Recent Transactions</h3>
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500 mt-1">Manage and track your financial flow</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-sm font-bold shadow-soft hover:shadow-premium transition-all"
          >
            <Download size={18} className="text-slate-400" />
            <span className="dark:text-white">Export CSV</span>
          </button>
          
          {role === 'admin' && (
            <button 
              onClick={() => {
                setEditingTransaction(null);
                setIsModalOpen(true);
              }}
              className="group flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95"
            >
              <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
              New Transaction
            </button>
          )}
        </div>
      </div>

      <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 shadow-soft overflow-hidden">
        {/* Filters Toolbar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by description or category..." 
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 text-sm focus:outline-none transition-all"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
              <Filter size={16} className="text-slate-400" />
              <select 
                value={filters.category}
                onChange={(e) => setFilters({ category: e.target.value })}
                className="bg-transparent text-sm font-bold border-none focus:ring-0 cursor-pointer dark:text-slate-100"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
              <Plus size={16} className="text-slate-400" />
              <select 
                value={filters.type}
                onChange={(e) => setFilters({ type: e.target.value })}
                className="bg-transparent text-sm font-bold border-none focus:ring-0 cursor-pointer dark:text-slate-100"
              >
                <option value="All">All Types</option>
                <option value="credit">Income</option>
                <option value="debit">Expenses</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-separate border-spacing-y-2">
            <thead>
              <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest text-left">
                <th className="px-4 py-2 cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => setSortConfig('date')}>
                  <div className="flex items-center gap-2">Date <ArrowUpDown size={14} /></div>
                </th>
                <th className="px-4 py-2">Description</th>
                <th className="px-4 py-2">Category</th>
                <th className="px-4 py-2 cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => setSortConfig('amount')}>
                  <div className="flex items-center gap-2">Amount <ArrowUpDown size={14} /></div>
                </th>
                <th className="px-4 py-2">Status</th>
                {role === 'admin' && <th className="px-4 py-2 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-3xl bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center text-slate-300">
                        <Filter size={32} />
                      </div>
                      <p className="text-slate-500 font-bold">No results found</p>
                      <p className="text-xs text-slate-400">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              ) : (
                transactions.map((t, i) => (
                  <motion.tr 
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group transition-all"
                  >
                    <td className="px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20 first:rounded-l-2xl text-sm font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">{t.date}</td>
                    <td className="px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20 text-sm font-extrabold text-slate-900 dark:text-white">{t.description}</td>
                    <td className="px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20">
                      <span className="px-3 py-1 rounded-lg bg-slate-200/50 dark:bg-slate-700/50 text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">{t.category}</span>
                    </td>
                    <td className={`px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20 text-sm font-black tabular-nums ${t.amount >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                      {t.amount >= 0 ? "+" : ""}{fmt(t.amount)}
                    </td>
                    <td className="px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20"><StatusBadge status={t.status} /></td>
                    {role === 'admin' && (
                      <td className="px-4 py-4 bg-slate-50/50 dark:bg-slate-900/20 last:rounded-r-2xl text-right opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => {
                              setEditingTransaction(t);
                              setIsModalOpen(true);
                            }}
                            className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => deleteTransaction(t.id)}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View - Cards */}
        <div className="lg:hidden space-y-4">
          {transactions.map(t => (
            <div key={t.id} className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700/50 space-y-4 relative">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.date} · {t.category}</p>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">{t.description}</h4>
                </div>
                <div className={`text-sm font-black tabular-nums ${t.amount >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                  {t.amount >= 0 ? "+" : ""}{fmt(t.amount)}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <StatusBadge status={t.status} />
                {role === 'admin' && (
                  <div className="flex gap-2">
                    <button onClick={() => { setEditingTransaction(t); setIsModalOpen(true); }} className="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-400 shadow-sm border border-slate-100 dark:border-slate-700"><Edit2 size={14} /></button>
                    <button onClick={() => deleteTransaction(t.id)} className="p-2 rounded-xl bg-white dark:bg-slate-800 text-rose-500 shadow-sm border border-slate-100 dark:border-slate-700"><Trash2 size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <TransactionModal 
            onClose={() => setIsModalOpen(false)} 
            transaction={editingTransaction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
