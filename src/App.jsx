import React, { useEffect, useState } from 'react';
import { useFinanceStore } from './store/useFinanceStore';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import SummaryCards from './components/dashboard/SummaryCards';
import FinancialCharts from './components/dashboard/FinancialCharts';
import TransactionList from './components/dashboard/TransactionList';
import Insights from './components/dashboard/Insights';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const { darkMode, activeView } = useFinanceStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SummaryCards />
            </motion.div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <motion.div 
                className="xl:col-span-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <FinancialCharts type="main" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <FinancialCharts type="breakdown" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Insights />
            </motion.div>
          </>
        );
      case 'transactions':
        return <TransactionList />;
      case 'analytics':
        return <FinancialCharts type="main" />;
      case 'insights':
        return <Insights />;
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <h2 className="text-xl font-bold capitalize">{activeView} Section</h2>
            <p className="text-sm">This module is coming soon in the next update.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans selection:bg-primary/20 selection:text-primary transition-colors duration-300">
      <Sidebar />
      
      <div className="lg:pl-64 flex flex-col min-h-screen transition-all duration-300">
        <Navbar />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto w-full space-y-8 pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
