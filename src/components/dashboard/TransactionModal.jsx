import React, { useState, useEffect } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { X, Calendar, Edit3, IndianRupee, Tag, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../../data/mockData';

export default function TransactionModal({ onClose, transaction }) {
  const { addTransaction, editTransaction } = useFinanceStore();
  
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    category: 'Groceries',
    type: 'debit',
    status: 'completed'
  });

  useEffect(() => {
    if (transaction) {
      setForm({
        ...transaction,
        amount: Math.abs(transaction.amount).toString()
      });
    }
  }, [transaction]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalAmount = form.type === 'debit' ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount));
    const data = { ...form, amount: finalAmount };
    
    if (transaction) {
      editTransaction(transaction.id, data);
    } else {
      addTransaction(data);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-[2.5rem] shadow-premium overflow-hidden border border-slate-100 dark:border-slate-700/50"
      >
        <div className="p-8 pb-4 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black tracking-tight dark:text-white">
              {transaction ? 'Adjust Transaction' : 'Record Transaction'}
            </h3>
            <p className="text-sm font-medium text-slate-400 dark:text-slate-500 mt-1">
              Keep your financial records up to date.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all shadow-soft"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar size={14} className="text-primary" />
                Transaction Date
              </label>
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <DollarSign size={14} className="text-success" />
                Amount (INR)
              </label>
              <input
                required
                type="number"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Edit3 size={14} className="text-accent" />
              Description
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Monthly Rent, Freelance Payment"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Tag size={14} className="text-warning" />
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all dark:text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Info size={14} className="text-primary" />
                Transaction Type
              </label>
              <div className="flex items-center p-1.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, type: 'credit' })}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    form.type === 'credit' 
                      ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-soft border border-slate-100 dark:border-slate-700' 
                      : 'text-slate-500'
                  }`}
                >
                  Income
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, type: 'debit' })}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    form.type === 'debit' 
                      ? 'bg-white dark:bg-slate-800 text-rose-600 shadow-soft border border-slate-100 dark:border-slate-700' 
                      : 'text-slate-500'
                  }`}
                >
                  Expense
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 rounded-2xl text-sm font-bold text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
            >
              Discard Changes
            </button>
            <button
              type="submit"
              className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white text-sm font-black shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95"
            >
              {transaction ? 'Save Adjustments' : 'Finalize Record'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
