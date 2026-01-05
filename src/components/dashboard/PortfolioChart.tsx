import React, { useState, useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Button } from '@/components/ui/button';
import { generateChartData } from '@/lib/mock-finance-data';
export function PortfolioChart() {
  const [range, setRange] = useState('1M');
  const data = useMemo(() => generateChartData(range), [range]);
  const isPositive = data[data.length - 1].value >= data[0].value;
  const strokeColor = isPositive ? '#10B981' : '#EF4444';
  const fillColor = isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';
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
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-background border rounded-lg p-2 shadow-sm">
                      <p className="text-sm font-bold tabular-nums">
                        ${Number(payload[0].value).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </p>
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
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}