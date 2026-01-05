import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
interface PortfolioSummaryProps {
  totalWealth: number;
  invested: number;
  cash: number;
  dayChange: number;
  dayChangePercent: number;
}
export function PortfolioSummary({ 
  totalWealth, 
  invested, 
  cash, 
  dayChange, 
  dayChangePercent 
}: PortfolioSummaryProps) {
  const isPositive = dayChange >= 0;
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Wealth</p>
        <motion.h1 
          key={totalWealth}
          initial={{ opacity: 0.8, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight tabular-nums"
        >
          ${totalWealth.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </motion.h1>
        <div className={cn(
          "flex items-center gap-1.5 font-semibold text-sm",
          isPositive ? "text-emerald-500" : "text-red-500"
        )}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>
            {isPositive ? '+' : ''}${Math.abs(dayChange).toFixed(2)} ({dayChangePercent}%)
          </span>
          <span className="text-muted-foreground font-normal ml-1">Today</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Invested</p>
            <p className="font-bold tabular-nums">${invested.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Cash</p>
            <p className="font-bold tabular-nums">${cash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
      </div>
    </div>
  );
}