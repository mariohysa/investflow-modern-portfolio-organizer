import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { AppLayout } from '@/components/layout/AppLayout';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import type { Portfolio, AllocationPoint } from '@shared/types';
import { Loader2, PieChart as PieIcon, BarChart3 } from 'lucide-react';
const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444'];
export function AnalyticsPage() {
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
  const holdings = portfolio?.holdings ?? [];
  const typeAllocation = holdings.reduce((acc, h) => {
    const value = h.totalQuantity * h.currentPrice;
    const existing = acc.find(item => item.name === h.type);
    if (existing) {
      existing.value += value;
    } else {
      acc.push({ name: h.type, value, color: '' });
    }
    return acc;
  }, [] as AllocationPoint[]).map((item, i) => ({ ...item, color: COLORS[i % COLORS.length] }));
  const topHoldings = [...holdings]
    .sort((a, b) => (b.totalQuantity * b.currentPrice) - (a.totalQuantity * a.currentPrice))
    .slice(0, 5);
  const totalInvested = holdings.reduce((acc, h) => acc + (h.totalQuantity * h.currentPrice), 0);
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 space-y-10">
          <header>
            <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
            <p className="text-muted-foreground mt-1">Deep dive into your asset allocation.</p>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-card border border-border rounded-3xl p-6 space-y-6"
            >
              <div className="flex items-center gap-2 font-bold text-lg">
                <PieIcon className="w-5 h-5 text-emerald-500" />
                <h2>Asset Allocation</h2>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={typeAllocation}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {typeAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      formatter={(value: number) => `$${value.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {typeAllocation.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 rounded-xl bg-secondary/30">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold tabular-nums">
                      {((item.value / (totalInvested || 1)) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-3xl p-6 space-y-6"
            >
              <div className="flex items-center gap-2 font-bold text-lg">
                <BarChart3 className="w-5 h-5 text-emerald-500" />
                <h2>Top Holdings</h2>
              </div>
              <div className="space-y-4">
                {topHoldings.map((h, i) => (
                  <div key={h.symbol} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>{h.name} ({h.symbol})</span>
                      <span className="tabular-nums">${(h.totalQuantity * h.currentPrice).toLocaleString()}</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((h.totalQuantity * h.currentPrice) / (totalInvested || 1)) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-emerald-500"
                      />
                    </div>
                  </div>
                ))}
                {topHoldings.length === 0 && (
                  <div className="py-20 text-center text-muted-foreground">
                    No data to display.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}