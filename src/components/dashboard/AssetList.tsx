import React from 'react';
import { MOCK_ASSETS } from '@/lib/mock-finance-data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
export function AssetList() {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold px-1">Holdings</h3>
      <div className="grid gap-3">
        {MOCK_ASSETS.map((asset) => (
          <div
            key={asset.id}
            className="group flex items-center justify-between p-4 rounded-2xl bg-card border border-border hover:border-foreground/20 transition-all cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center font-bold text-xs">
                {asset.symbol.slice(0, 2)}
              </div>
              <div>
                <p className="font-bold leading-none">{asset.symbol}</p>
                <p className="text-xs text-muted-foreground mt-1">{asset.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold tabular-nums">
                ${asset.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <div className={cn(
                "text-xs font-semibold mt-1",
                asset.change24h >= 0 ? "text-emerald-500" : "text-red-500"
              )}>
                {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
              </div>
            </div>
            <div className="hidden md:block text-right min-w-[120px]">
              <p className="font-medium text-sm tabular-nums">
                {(asset.quantity * asset.currentPrice).toLocaleString(undefined, { style: 'currency', currency: 'USD' })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {asset.quantity} shares
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}