import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import type { Portfolio } from '@shared/types';
import { Loader2, ArrowUpRight, ArrowDownRight, History } from 'lucide-react';
import { cn } from '@/lib/utils';
export function ActivityPage() {
  const { data: portfolio, isLoading } = useQuery<Portfolio>({
    queryKey: ['portfolio'],
    queryFn: () => api('/api/portfolio'),
  });
  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }
  const transactions = portfolio?.transactions ?? [];
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-10">
          <header>
            <h1 className="text-3xl font-bold tracking-tight">Activity</h1>
            <p className="text-muted-foreground mt-1">Your chronological transaction history.</p>
          </header>
          <div className="space-y-4">
            {transactions.length > 0 ? (
              transactions.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card border border-border p-4 rounded-2xl flex items-center justify-between hover:border-foreground/20 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      tx.type === 'BUY' ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                    )}>
                      {tx.type === 'BUY' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{tx.symbol}</span>
                        <span className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                          tx.type === 'BUY' ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                        )}>
                          {tx.type}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {format(tx.timestamp, 'MMM d, yyyy • HH:mm')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold tabular-nums">
                      {tx.type === 'BUY' ? '-' : '+'}${(tx.quantity * tx.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                      {tx.quantity} shares @ ${tx.price.toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-24 border border-dashed rounded-3xl bg-secondary/20">
                <History className="w-10 h-10 text-muted-foreground mb-4" />
                <p className="font-medium">No activity yet</p>
                <p className="text-sm text-muted-foreground">Log a transaction to see it here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}