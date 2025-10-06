import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const PORT = process.env.API_PORT ? Number(process.env.API_PORT) : 5174;
const db = new Database('./site.db', { fileMustExist: true });

const app = express();
app.use(cors());
app.use(express.json());

// утилиты
const all = <T=any>(sql: string, ...params: any[]) =>
  db.prepare(sql).all(...params) as T[];
const get = <T=any>(sql: string, ...params: any[]) =>
  db.prepare(sql).get(...params) as T | undefined;
const run = (sql: string, ...params: any[]) =>
  db.prepare(sql).run(...params);

// нормализация boolean
const b = (v: any) => (v ? 1 : 0);

// PRODUCTS
app.get('/api/products', (req, res) => {
  const onlyActive = String(req.query.active ?? '1') === '1';
  const rows = all(
    `SELECT * FROM products ${onlyActive ? 'WHERE is_active=1' : ''} ORDER BY order_index ASC`
  ).map((r: any) => ({ ...r, is_active: r.is_active === 1 }));
  res.json(rows);
});

// TEAM
app.get('/api/team-members', (_req, res) => {
  const rows = all(`SELECT * FROM team_members WHERE is_active=1 ORDER BY order_index ASC`)
    .map((r: any) => ({ ...r, is_active: r.is_active === 1 }));
  res.json(rows);
});

// PARTNERS
app.get('/api/partners', (_req, res) => {
  const rows = all(`SELECT * FROM partners WHERE is_active=1 ORDER BY order_index ASC`)
    .map((r: any) => ({ ...r, is_active: r.is_active === 1 }));
  res.json(rows);
});

// (опционально) POST/PUT/DELETE для админки добавишь позже

app.listen(PORT, () => console.log(`API http://localhost:${PORT}`));
