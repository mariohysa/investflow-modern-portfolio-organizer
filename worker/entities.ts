import { IndexedEntity } from "./core-utils";
import type { Portfolio, Transaction, PortfolioAsset, TransactionType, AssetType } from "@shared/types";
export class PortfolioEntity extends IndexedEntity<Portfolio> {
  static readonly entityName = "portfolio";
  static readonly indexName = "portfolios";
  static readonly initialState: Portfolio = {
    id: "default",
    cashBalance: 10000,
    holdings: [],
    transactions: []
  };
  static seedData: Portfolio[] = [
    {
      id: "user-1",
      cashBalance: 5200.50,
      transactions: [],
      holdings: [
        { symbol: 'AAPL', name: 'Apple Inc.', type: 'Stock', totalQuantity: 10, averageBuyPrice: 150.0, currentPrice: 189.45, change24h: 1.2 },
        { symbol: 'MSFT', name: 'Microsoft', type: 'Stock', totalQuantity: 5, averageBuyPrice: 310.0, currentPrice: 415.10, change24h: 0.8 },
        { symbol: 'BTC', name: 'Bitcoin', type: 'Crypto', totalQuantity: 0.05, averageBuyPrice: 42000, currentPrice: 64200.12, change24h: 3.1 }
      ]
    }
  ];
  async addTransaction(txData: Omit<Transaction, 'id' | 'timestamp'> & { assetType?: AssetType }): Promise<Portfolio> {
    return this.mutate(state => {
      const { assetType, ...txBase } = txData;
      const tx: Transaction = {
        ...txBase,
        id: crypto.randomUUID(),
        timestamp: Date.now()
      };
      const amount = tx.quantity * tx.price;
      const newCash = tx.type === 'BUY' ? state.cashBalance - amount : state.cashBalance + amount;
      if (newCash < 0 && tx.type === 'BUY') {
        throw new Error("Insufficient cash balance");
      }
      const holdings = [...state.holdings];
      const assetIndex = holdings.findIndex(h => h.symbol === tx.symbol);
      if (tx.type === 'BUY') {
        if (assetIndex > -1) {
          const asset = holdings[assetIndex];
          const totalCost = (asset.totalQuantity * asset.averageBuyPrice) + amount;
          const newQty = asset.totalQuantity + tx.quantity;
          holdings[assetIndex] = {
            ...asset,
            totalQuantity: newQty,
            averageBuyPrice: totalCost / newQty
          };
        } else {
          holdings.push({
            symbol: tx.symbol,
            name: tx.symbol,
            type: assetType || 'Stock',
            totalQuantity: tx.quantity,
            averageBuyPrice: tx.price,
            currentPrice: tx.price,
            change24h: 0
          });
        }
      } else {
        if (assetIndex === -1 || holdings[assetIndex].totalQuantity < tx.quantity) {
          throw new Error("Insufficient shares to sell");
        }
        const asset = holdings[assetIndex];
        const newQty = asset.totalQuantity - tx.quantity;
        if (newQty <= 0) {
          holdings.splice(assetIndex, 1);
        } else {
          holdings[assetIndex] = { ...asset, totalQuantity: newQty };
        }
      }
      return {
        ...state,
        cashBalance: newCash,
        holdings,
        transactions: [tx, ...state.transactions]
      };
    });
  }
  async getHistory(range: string) {
    const points = range === '1D' ? 24 : range === '1W' ? 7 : 30;
    const state = await this.getState();
    const invested = state.holdings.reduce((acc, h) => acc + (h.totalQuantity * h.currentPrice), 0);
    const baseValue = state.cashBalance + invested;
    return Array.from({ length: points }).map((_, i) => ({
      time: i,
      value: baseValue * (1 + (Math.sin(i / 5) * 0.02) + (Math.random() * 0.01 - 0.005))
    }));
  }
}