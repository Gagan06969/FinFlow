import React from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { 
  Search, 
  Sun, 
  Moon, 
  Bell, 
  Settings,
  ChevronDown,
  User,
  ShieldCheck,
  Eye
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { darkMode, toggleDarkMode, role, setRole, searchQuery, setSearchQuery } = useFinanceStore();

  return (
    <header className="sticky top-0 z-30 h-20 flex items-center gap-4 px-6 md:px-10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 transition-all duration-300">
      {/* Search Bar */}
      <div className="relative flex-1 max-w-md hidden sm:block">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search transactions, insights..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all hover:bg-slate-100 dark:hover:bg-slate-800/80"
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        {/* Role Switcher */}
        <div className="flex items-center p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setRole('viewer')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              role === 'viewer' 
                ? "bg-white dark:bg-slate-700 text-primary shadow-premium" 
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Eye size={14} />
            <span className="hidden xs:inline">Viewer</span>
          </button>
          <button
            onClick={() => setRole('admin')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              role === 'admin' 
                ? "bg-white dark:bg-slate-700 text-primary shadow-premium" 
                : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <ShieldCheck size={14} />
            <span className="hidden xs:inline">Admin</span>
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-premium hover:scale-105 active:scale-95 transition-all text-slate-600 dark:text-slate-400"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <button className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-premium relative transition-all hover:scale-105 text-slate-600 dark:text-slate-400">
          <Bell size={20} />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-slate-100 dark:border-slate-800">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-accent p-0.5 shadow-premium cursor-pointer hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
              <User size={20} className="text-primary" />
            </div>
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-bold truncate tracking-tight dark:text-white">Jane Doe</p>
            <p className="text-xs text-slate-400 font-medium">Premium User</p>
          </div>
          <ChevronDown size={16} className="text-slate-400 cursor-pointer" />
        </div>
      </div>
    </header>
  );
}
