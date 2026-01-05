import React from 'react';
import { cn } from '@/lib/utils';
import type { PortfolioAsset } from '@shared/types';
import { Briefcase } from 'lucide-react';
interface AssetListProps {
  assets: PortfolioAsset[];
}
export function AssetList({ assets }: AssetListProps) {
  if (assets.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-bold px-1">Holdings</h3>
        <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed rounded-3xl bg-secondary/20">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="font-bold text-lg">No holdings yet</p>
          <p className="text-muted-foreground text-sm text-center max-w-xs mt-1">
            Start building your portfolio by adding your first transaction above.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold px-1">Holdings</h3>
      <div className="grid gap-3">
        {assets.map((asset) => (
          <div
            key={asset.symbol}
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
            <div className="hidden md:block text-right min-w-[150px]">
              <p className="font-bold text-sm tabular-nums">
                {(asset.totalQuantity * asset.currentPrice).toLocaleString(undefined, { style: 'currency', currency: 'USD' })}
              </p>
              <div className="flex items-center justify-end gap-2 mt-1">
                <p className="text-xs text-muted-foreground">
                  {asset.totalQuantity} shares
                </p>
                <span className="text-[10px] text-muted-foreground/50">•</span>
                <p className="text-[10px] text-muted-foreground">
                  Avg: ${asset.averageBuyPrice.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}