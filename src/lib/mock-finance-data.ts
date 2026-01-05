export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: 'Stock' | 'ETF' | 'Crypto';
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  change24h: number;
}
export const MOCK_ASSETS: Asset[] = [
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', type: 'Stock', quantity: 12.5, avgPrice: 150.2, currentPrice: 189.45, change24h: 1.2 },
  { id: '2', symbol: 'TSLA', name: 'Tesla, Inc.', type: 'Stock', quantity: 5.0, avgPrice: 210.0, currentPrice: 175.22, change24h: -2.4 },
  { id: '3', symbol: 'MSFT', name: 'Microsoft', type: 'Stock', quantity: 8.0, avgPrice: 320.5, currentPrice: 415.10, change24h: 0.8 },
  { id: '4', symbol: 'VUSA', name: 'Vanguard S&P 500', type: 'ETF', quantity: 45.0, avgPrice: 72.1, currentPrice: 88.34, change24h: 0.45 },
  { id: '5', symbol: 'BTC', name: 'Bitcoin', type: 'Crypto', quantity: 0.05, avgPrice: 42000, currentPrice: 64200.12, change24h: 3.1 },
];
export const generateChartData = (range: string) => {
  const points = range === '1D' ? 24 : range === '1W' ? 7 : 30;
  const baseValue = 15420.50;
  return Array.from({ length: points }).map((_, i) => ({
    time: i,
    value: baseValue + Math.sin(i / 2) * 500 + (Math.random() - 0.5) * 200,
  }));
};