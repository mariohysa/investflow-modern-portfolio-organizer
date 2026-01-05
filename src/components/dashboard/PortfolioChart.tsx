import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import type { PortfolioHistoryPoint } from '@shared/types';
import { Loader2 } from 'lucide-react';
export function PortfolioChart() {
  const [range, setRange] = useState('1M');
  const { data: history, isLoading } = useQuery<PortfolioHistoryPoint[]>({
    queryKey: ['portfolio-history', range],
    queryFn: () => api(`/api/portfolio/history?range=${range}`),
  });
  const isPositive = history && history.length > 1 
    ? history[history.length - 1].value >= history[0].value 
    : true;
  const strokeColor = isPositive ? '#10B981' : '#EF4444';
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['1D', '1W', '1M', '1Y', 'ALL'].map((r) => (
          <Button
            key={r}
            variant={range === r ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setRange(r)}
            className="rounded-full px-4 h-8 text-xs font-semibold transition-all"
          >
            {r}
          </Button>
        ))}
      </div>
      <div className="h-[300px] w-full flex items-center justify-center relative">
        {isLoading ? (
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={strokeColor} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-xl p-3 shadow-xl backdrop-blur-sm bg-background/80">
                        <p className="text-sm font-bold tabular-nums">
                          ${Number(payload[0].value).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Performance</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={strokeColor}
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorValue)"
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}