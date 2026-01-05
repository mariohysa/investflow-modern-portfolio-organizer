export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type AssetType = 'Stock' | 'ETF' | 'Crypto';
export type TransactionType = 'BUY' | 'SELL';
export interface Transaction {
  id: string;
  symbol: string;
  type: TransactionType;
  quantity: number;
  price: number;
  timestamp: number;
}
export interface PortfolioAsset {
  symbol: string;
  name: string;
  type: AssetType;
  totalQuantity: number;
  averageBuyPrice: number;
  currentPrice: number;
  change24h: number;
}
export interface Portfolio {
  id: string;
  cashBalance: number;
  holdings: PortfolioAsset[];
  transactions: Transaction[];
}
export interface PortfolioHistoryPoint {
  time: number;
  value: number;
}
export interface AllocationPoint {
  name: string;
  value: number;
  color: string;
}