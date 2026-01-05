import { Hono } from "hono";
import type { Env } from './core-utils';
import { PortfolioEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { TransactionType } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  const DEFAULT_PORTFOLIO_ID = "user-1";
  app.get('/api/portfolio', async (c) => {
    await PortfolioEntity.ensureSeed(c.env);
    const portfolio = new PortfolioEntity(c.env, DEFAULT_PORTFOLIO_ID);
    if (!await portfolio.exists()) return notFound(c, 'Portfolio not found');
    return ok(c, await portfolio.getState());
  });
  app.post('/api/portfolio/transactions', async (c) => {
    const body = await c.req.json() as { 
      symbol: string; 
      type: TransactionType; 
      quantity: number; 
      price: number;
    };
    if (!body.symbol || !body.type || !body.quantity || !body.price) {
      return bad(c, 'Missing transaction details');
    }
    try {
      const portfolio = new PortfolioEntity(c.env, DEFAULT_PORTFOLIO_ID);
      const updated = await portfolio.addTransaction({
        symbol: body.symbol.toUpperCase(),
        type: body.type,
        quantity: Number(body.quantity),
        price: Number(body.price)
      });
      return ok(c, updated);
    } catch (e) {
      return bad(c, e instanceof Error ? e.message : 'Transaction failed');
    }
  });
  app.get('/api/portfolio/history', async (c) => {
    const range = c.req.query('range') || '1M';
    const portfolio = new PortfolioEntity(c.env, DEFAULT_PORTFOLIO_ID);
    return ok(c, await portfolio.getHistory(range));
  });
}