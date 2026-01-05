import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PieChart } from 'lucide-react';
import { cn } from '@/lib/utils';
export function PortfolioSummary() {
  const totalBalance = 15420.50;
  const dayChange = 124.30;
  const dayPercent = 0.81;
  const isPositive = dayChange >= 0;
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Wealth</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight tabular-nums">
          ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h1>
        <div className={cn(
          "flex items-center gap-1.5 font-semibold text-sm",
          isPositive ? "text-emerald-500" : "text-red-500"
        )}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>
            {isPositive ? '+' : ''}${Math.abs(dayChange).toFixed(2)} ({dayPercent}%)
          </span>
          <span className="text-muted-foreground font-normal ml-1">Today</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Invested</p>
            <p className="font-bold tabular-nums">$14,200.00</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Cash</p>
            <p className="font-bold tabular-nums">$1,220.50</p>
          </div>
        </div>
      </div>
    </div>
  );
}