import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { PortfolioSummary } from '@/components/dashboard/PortfolioSummary';
import { PortfolioChart } from '@/components/dashboard/PortfolioChart';
import { AssetList } from '@/components/dashboard/AssetList';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AddTransactionDialog } from '@/components/dashboard/AddTransactionDialog';
import { Toaster } from '@/components/ui/sonner';
import { motion } from 'framer-motion';
import type { Portfolio } from '@shared/types';
import { Loader2 } from 'lucide-react';
export function HomePage() {
  const { data: portfolio, isLoading: isPortfolioLoading } = useQuery<Portfolio>({
    queryKey: ['portfolio'],
    queryFn: () => api('/api/portfolio'),
  });
  const invested = portfolio?.holdings.reduce((acc, h) => acc + (h.totalQuantity * h.currentPrice), 0) ?? 0;
  const cash = portfolio?.cashBalance ?? 0;
  const totalWealth = invested + cash;
  if (isPortfolioLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-12">
          <header className="flex flex-col sm:flex-row justify-between items-start gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full sm:w-auto"
            >
              <PortfolioSummary
                totalWealth={totalWealth}
                invested={invested}
                cash={cash}
                dayChange={124.30}
                dayChangePercent={0.81}
              />
            </motion.div>
            <div className="flex items-center gap-3">
              <AddTransactionDialog />
              <ThemeToggle className="static" />
            </div>
          </header>
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-card/30 rounded-3xl p-2 sm:p-4 border border-border/40"
          >
            <PortfolioChart />
          </motion.section>
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <AssetList assets={portfolio?.holdings ?? []} />
          </motion.section>
        </div>
      </div>
      <Toaster richColors closeButton position="top-right" />
    </AppLayout>
  );
}