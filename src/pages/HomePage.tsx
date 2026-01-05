import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PortfolioSummary } from '@/components/dashboard/PortfolioSummary';
import { PortfolioChart } from '@/components/dashboard/PortfolioChart';
import { AssetList } from '@/components/dashboard/AssetList';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import { motion } from 'framer-motion';
export function HomePage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-12 space-y-12">
          <header className="flex justify-between items-start">
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PortfolioSummary />
            </motion.div>
            <ThemeToggle className="static" />
          </header>
          <motion.section 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-card/30 rounded-3xl p-2 sm:p-4"
          >
            <PortfolioChart />
          </motion.section>
          <motion.section 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <AssetList />
          </motion.section>
        </div>
      </div>
      <Toaster richColors closeButton />
    </AppLayout>
  );
}