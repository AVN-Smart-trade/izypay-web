/**
 * In-browser stand-in for the backend, used only while a demo account is signed in.
 * It answers the same URLs the real services do, with realistic data, so every portal has content even when no
 * backend is deployed. State lives in memory and resets when the page is reloaded.
 */
import type { ApiResponse, RequestOptions } from '../api/client';
import { productPhoto } from '../lib/images';
import { demoLogin } from './demoSession';
import { DEMO_USERS, EXTRA_DEMO_USERS, demoUserByLogin, toAccount } from './demoUsers';

type Json = Record<string, any>;

const MERCHANTS: Record<number, string> = { 1: 'Mbare Fresh Produce', 2: 'Harare Agro Supplies', 3: 'Bulawayo Tech Traders', 4: 'Mutare Wholesale Market' };
const SHOP_OF_OWNER: Record<number, number> = { 102: 1, 103: 2, 104: 3, 105: 4 };

// merchant, name, category, brand, size, price, stock, description
const PRODUCTS: Array<[number, string, string, string, string, number, number, string]> = [
  [1, 'Tomatoes (1kg)', 'Vegetables', '', '1kg', 2.5, 14, 'Fresh Roma tomatoes picked this morning.'],
  [1, 'Onions (1kg)', 'Vegetables', '', '1kg', 1.8, 200, 'Firm red onions, graded.'],
  [1, 'Sugar Beans (5kg)', 'Pulses', '', '5kg', 12, 60, 'Cleaned sugar beans, ready to cook.'],
  [1, 'Cabbage (head)', 'Vegetables', '', '1 head', 1.2, 9, 'Large green cabbage heads.'],
  [1, 'Carrots (1kg)', 'Vegetables', '', '1kg', 2, 110, 'Sweet crunchy carrots.'],
  [1, 'Green Maize Cobs (dozen)', 'Vegetables', '', '12 cobs', 4, 70, 'Roasting-ready green mealies.'],
  [1, 'Butternut (1kg)', 'Vegetables', '', '1kg', 1.5, 0, 'Sweet butternut squash.'],
  [2, 'Maize Meal (10kg)', 'Grains', 'Gold Leaf', '10kg', 8.5, 80, 'Roller meal for everyday sadza.'],
  [2, 'Maize Meal (5kg)', 'Grains', 'Gold Leaf', '5kg', 4.6, 120, 'Convenient 5kg mealie meal pack.'],
  [2, 'Rice (5kg)', 'Grains', '', '5kg', 10.5, 95, 'Long-grain white rice.'],
  [2, 'Cooking Oil (2L)', 'Groceries', 'Pure Gold', '2L', 6.2, 140, 'Refined vegetable cooking oil.'],
  [2, 'Sugar (2kg)', 'Groceries', 'Huletts', '2kg', 3.8, 160, 'Huletts white sugar.'],
  [2, 'Salt (1kg)', 'Groceries', '', '1kg', 0.9, 12, 'Iodised table salt.'],
  [2, 'Wheat Flour (2kg)', 'Grains', '', '2kg', 3.1, 17, 'All-purpose wheat flour.'],
  [2, 'Groundnuts (1kg)', 'Pulses', '', '1kg', 4.5, 0, 'Shelled raw groundnuts.'],
  [3, 'Solar Lantern', 'Electronics', '', 'rechargeable', 12, 8, 'Rechargeable solar lantern with USB output.'],
  [3, 'Phone Charger (fast)', 'Electronics', '', '20W', 5.5, 80, 'Fast USB-C wall charger.'],
  [3, 'USB Cable (1m)', 'Electronics', '', '1m', 3, 15, 'Braided USB-C cable.'],
  [3, 'Power Bank', 'Electronics', '', '10000mAh', 18, 0, 'Slim 10000mAh power bank.'],
  [3, 'LED Bulbs (4-pack)', 'Electronics', '', '4 x 9W', 6, 100, 'Energy-saving LED bulbs.'],
  [3, 'Earphones', 'Electronics', '', 'wired', 4, 90, 'Wired in-ear earphones with mic.'],
  [4, 'Cooking Oil (2L)', 'Groceries', 'Pure Gold', '2L', 6, 120, 'Refined vegetable cooking oil, wholesale pricing.'],
  [4, 'Cooking Oil (20L)', 'Groceries', 'Pure Gold', '20L', 55, 6, '20-litre drum for traders.'],
  [4, 'Laundry Soap Bar', 'Household', '', '1 bar', 0.8, 400, 'Heavy-duty laundry bar soap.'],
  [4, 'Washing Powder (2kg)', 'Household', '', '2kg', 5.2, 90, 'Hand-wash powder.'],
  [4, 'Tea Bags (100)', 'Groceries', 'Tanganda', '100 bags', 3.9, 11, 'Tanganda tea bags.'],
  [4, 'Bread Flour (10kg)', 'Grains', '', '10kg', 11.5, 60, 'Strong bread flour.'],
  [4, 'Margarine (500g)', 'Groceries', '', '500g', 2.6, 0, 'Table margarine tub.'],
  [4, 'Sugar (2kg)', 'Groceries', 'Huletts', '2kg', 3.6, 200, 'Huletts white sugar, wholesale.'],
];

// userId -> [USD bal, USD reserved, ZIG bal, ZIG reserved, DAC bal, DAC reserved]
const WALLET_BASE: Record<number, number[]> = {
  101: [1245.5, 65, 38420, 1620, 450, 50],
  102: [4820.75, 350, 152300, 8200, 1900, 200],
  106: [640, 35, 21000, 800, 45, 10],
  1: [15250, 500, 480000, 12000, 5000, 250],
  108: [500, 20, 12000, 300, 100, 5],
};

interface Tx { id: number; transactionRef: string; userId: number; walletId: number; type: string; amount: number; currency: string; status: string; reference: string; createdDate: string }
interface Inv { id: number; merchantId: number; productName: string; quantity: number; unitPrice: number; currency: string; category: string; description: string; brand: string | null; sizeLabel: string | null; imageUrl: string | null }

const minsAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();

const state = {
  wallets: new Map<number, Record<string, { id: number; balance: number; reserved: number }>>(),
  txs: new Map<number, Tx[]>(),
  inventory: PRODUCTS.map(
    (p, i): Inv => ({ id: i + 1, merchantId: p[0], productName: p[1], quantity: p[6], unitPrice: p[5], currency: 'USD', category: p[2], description: p[7], brand: p[3] || null, sizeLabel: p[4], imageUrl: productPhoto(p[1]) }),
  ),
  nextInv: 100,
  nextTx: 9000,
  drafts: new Map<number, Json>(),
  nextDraft: 1,
  accountPatch: new Map<string, Json>(),
};

function walletsFor(userId: number) {
  let w = state.wallets.get(userId);
  if (!w) {
    const b = WALLET_BASE[userId] ?? [150, 10, 3000, 100, 50, 5];
    w = { USD: { id: userId * 10 + 1, balance: b[0], reserved: b[1] }, ZIG: { id: userId * 10 + 2, balance: b[2], reserved: b[3] }, DAC: { id: userId * 10 + 3, balance: b[4], reserved: b[5] } };
    state.wallets.set(userId, w);
  }
  return w;
}

function txsFor(userId: number): Tx[] {
  let list = state.txs.get(userId);
  if (!list) {
    const vendor = userId >= 102 && userId <= 105;
    const rows: Array<[string, string, number, string, string, number]> = vendor
      ? [
          ['USD', 'CREDIT', 25.5, 'SUCCESS', 'Payment from order ORD-001234', 60],
          ['USD', 'CREDIT', 120, 'SUCCESS', 'Payment from order ORD-001235 (escrow released)', 240],
          ['USD', 'DEBIT', 200, 'SUCCESS', 'Withdrawal to bank account', 1440],
          ['DAC', 'CREDIT', 150, 'SUCCESS', 'DAC Exchange - Maize Sale', 1500],
          ['USD', 'CREDIT', 5, 'SUCCESS', 'Payment from order ORD-001236', 2880],
          ['ZIG', 'CREDIT', 4500, 'SUCCESS', 'ZiG deposit', 2900],
          ['USD', 'DEBIT', 85, 'SUCCESS', 'Refund for dispute DSP-003', 7200],
          ['USD', 'CREDIT', 85.5, 'PENDING', 'Order held in escrow', 8640],
        ]
      : [
          ['USD', 'DEBIT', 25.5, 'SUCCESS', 'Scan & Pay - Mbare Fresh Produce', 60],
          ['USD', 'CREDIT', 25, 'SUCCESS', 'P2P from Nyasha Dube', 240],
          ['USD', 'CREDIT', 200, 'SUCCESS', 'Mobile Money Deposit', 1440],
          ['DAC', 'CREDIT', 150, 'SUCCESS', 'DAC Exchange - Maize Sale', 1500],
          ['USD', 'TRANSFER', 50, 'SUCCESS', 'P2P to Chipo Ndlovu - Lunch money', 2880],
          ['ZIG', 'TRANSFER', 100, 'PENDING', 'P2P to Blessing Ncube - Business payment', 2900],
          ['USD', 'DEBIT', 42, 'SUCCESS', 'Order ORD-001238 - Bulawayo Tech Traders', 7200],
          ['USD', 'DEBIT', 85.5, 'PENDING', 'Escrow hold - Order ORD-001237', 8640],
        ];
    list = rows.map((r, i) => ({ id: userId * 100 + i + 1, transactionRef: `TXN-W-${userId}${String(i + 1).padStart(3, '0')}`, userId, walletId: walletsFor(userId)[r[0]].id, type: r[1], amount: r[2], currency: r[0], status: r[3], reference: r[4], createdDate: minsAgo(r[5]) }));
    state.txs.set(userId, list);
  }
  return list;
}

function addTx(userId: number, currency: string, type: string, amount: number, reference: string): Tx {
  const tx: Tx = { id: state.nextTx++, transactionRef: `TXN-W-D${state.nextTx}`, userId, walletId: walletsFor(userId)[currency].id, type, amount, currency, status: 'SUCCESS', reference, createdDate: new Date().toISOString() };
  txsFor(userId).unshift(tx);
  return tx;
}

function salesFor(merchantId: number) {
  const out: Array<{ id: number; merchantId: number; amount: number; timestamp: string }> = [];
  for (let i = 1; i <= 300; i++) out.push({ id: merchantId * 1000 + i, merchantId, amount: Math.round((3 + ((i * 37 + merchantId * 11) % 90) + ((i * 13) % 7) / 10) * 100) / 100, timestamp: minsAgo(i * 431 + merchantId * 97) });
  [45, 190, 420, 700].forEach((m, k) => out.push({ id: merchantId * 1000 + 400 + k, merchantId, amount: [18.5, 32.2, 9.75, 54][k] + (merchantId * 7) % 11, timestamp: minsAgo(m) }));
  return out.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}

const ok = <T>(data: unknown, headers: Record<string, string> = {}, status = 200): ApiResponse<T> => ({ data: data as T, headers: new Headers(headers), status });

function currentUser() {
  return demoUserByLogin(demoLogin());
}

function reply(text: string, portal: string): string {
  const t = text.toLowerCase();
  const p = (path: string) => `/${portal}${path}`;
  const rules: Array<[RegExp, string]> = [
    [/balance|how much (do i|money)|transactions?\b/, `I can't see your account, so I can't tell you your balance or recent activity. Your wallet shows it: ${p('/izypay-wallet')}, and your history is on ${p(portal === 'customer' ? '/transactions' : '/izypay-wallet')}.`],
    [/send money|transfer|p2p|friend/, `Open P2P Transfer (${p('/p2p-transfer')}), choose the currency, enter the recipient and the amount, then send. P2P transfers are free. Never share your PIN or OTP with anyone.`],
    [/escrow/, 'Escrow holds your payment safely until you confirm the order has arrived. Only then is the money released to the vendor.'],
    [/dispute|refund|never arrive|did not arrive/, `If an order has a problem, open Disputes (${p('/disputes')}), pick the order and describe it. The escrow payment stays held while it is reviewed. For anything urgent, use Support (${p('/support')}).`],
    [/add (a )?product|new product|list(ing)? (a )?product/, 'On the Products page (/vendor/products) click Add Product, then enter the name, category, price in USD, stock and an optional description, and save.'],
    [/dac|digital asset/, 'DAC means Digital Asset Credits. 1 DAC equals 1 USD and each credit is backed by real goods such as grain, held in a warehouse.'],
    [/mbeu|chibage|mealie|maize/, 'Unogona kutsvaga mbeu yechibage paMarketplace (/customer/marketplace). Mari yako inobatwa neescrow kusvika wasimbisa kuti wawana zvaunoda.'],
    [/ngithumela|imali|umngane/, 'Vula i-P2P Transfer (/customer/p2p-transfer), khetha imali, faka othola imali kanye nenani, uthumele. Ukuthumela imali phakathi kwabantu akukhokhelwa.'],
    [/hello|hi\b|mhoro|sawubona|hey/, 'Mhoro! Hello! I can explain how anything on Usizo Nexus works. What would you like to know?'],
  ];
  const hit = rules.find(([re]) => re.test(t));
  return `${hit ? hit[1] : `I can help with wallets, payments, the marketplace, escrow and disputes, in English, Shona or Ndebele. Try asking "How do I send money?" or "What is escrow?"`}\n\n(Demo mode: replies are scripted because no live AI server is connected.)`;
}

/** Returns the demo response for a request, or null when the demo server has nothing for that URL. */
export async function demoRequest<T>(path: string, options: RequestOptions): Promise<ApiResponse<T> | null> {
  const user = currentUser();
  if (!user) return null;
  const method = (options.method ?? (options.body !== undefined ? 'POST' : 'GET')).toUpperCase();
  const url = new URL(path, 'http://demo.local');
  const p = url.pathname.replace(/^\/services\/[^/]+/, '');
  const svc = /^\/services\/([^/]+)/.exec(url.pathname)?.[1] ?? 'gateway';
  const q = url.searchParams;
  const body = (options.body ?? {}) as Json;
  let m: RegExpExecArray | null;

  // ---- account and admin
  if (svc === 'gateway' && p === '/api/account') {
    if (method === 'POST') {
      state.accountPatch.set(user.login, { ...(state.accountPatch.get(user.login) ?? {}), ...body });
      return ok<T>(undefined, {}, 204);
    }
    return ok<T>({ ...toAccount(user), ...(state.accountPatch.get(user.login) ?? {}) });
  }
  if (p === '/api/admin/users' && method === 'GET') {
    const all = [...DEMO_USERS.map(toAccount), ...EXTRA_DEMO_USERS].sort((a, b) => (b.id ?? 0) - (a.id ?? 0));
    return ok<T>(all, { 'X-Total-Count': String(all.length) });
  }
  if ((m = /^\/api\/admin\/users\/([^/]+)$/.exec(p)) && method === 'GET') {
    const u = [...DEMO_USERS.map(toAccount), ...EXTRA_DEMO_USERS].find((x) => x.login === decodeURIComponent(m![1]));
    return u ? ok<T>(u) : null;
  }

  // ---- wallet
  if ((m = /^\/api\/wallets\/(\d+)$/.exec(p)) && method === 'GET') {
    const id = Number(m[1]);
    const w = walletsFor(id);
    const res: Json = {};
    for (const c of Object.keys(w)) res[c] = { id: w[c].id, userId: id, currency: c, balance: w[c].balance, reservedBalance: w[c].reserved };
    return ok<T>(res);
  }
  if (p === '/api/transactions' && method === 'GET') return ok<T>(txsFor(Number(q.get('userId') ?? user.id)));
  if ((m = /^\/api\/savings\/(\d+)$/.exec(p)) && method === 'GET') {
    const id = Number(m[1]);
    const goals: Array<[string, number, string]> = id === 101 ? [['USD', 850, 'Emergency Fund'], ['ZIG', 15000, 'Festive Season Stock']] : [['USD', 400, 'Savings goal']];
    return ok<T>(goals.map((g, i) => ({ id: id * 10 + i, userId: id, currency: g[0], balance: g[1], goal: g[2] })));
  }
  if (p === '/api/wallets/credit' || p === '/api/wallets/debit') {
    const w = walletsFor(body.userId)[body.currency];
    if (p.endsWith('debit')) {
      if (w.balance < body.amount) throw Object.assign(new Error('Insufficient balance'), { status: 400 });
      w.balance -= body.amount;
    } else w.balance += body.amount;
    return ok<T>(addTx(body.userId, body.currency, p.endsWith('debit') ? 'DEBIT' : 'CREDIT', body.amount, p.endsWith('debit') ? 'Payment' : 'Top up'));
  }
  if (p === '/api/wallets/transfer') {
    const from = walletsFor(body.fromUserId)[body.currency];
    if (from.balance < body.amount) throw Object.assign(new Error('Insufficient balance'), { status: 400 });
    from.balance -= body.amount;
    walletsFor(body.toUserId)[body.currency].balance += body.amount;
    addTx(body.fromUserId, body.currency, 'TRANSFER', body.amount, `P2P to user ${body.toUserId}`);
    addTx(body.toUserId, body.currency, 'TRANSFER', body.amount, `P2P from user ${body.fromUserId}`);
    return ok<T>({ status: 'SUCCESS' });
  }

  // ---- payments
  if (p === '/api/payments' && method === 'GET') {
    const id = Number(q.get('userId') ?? user.id);
    const rows: Array<[string, number, string, string, string, string | null]> = [
      ['PAY-2026-001234', 25.5, 'NORMAL', 'SUCCESS', 'Mbare Fresh Produce', null],
      ['PAY-2026-001237', 85.5, 'ESCROW', 'PENDING', 'Mutare Wholesale Market', 'HELD'],
      ['PAY-2026-001238', 42, 'NORMAL', 'SUCCESS', 'Bulawayo Tech Traders', null],
      ['PAY-2026-001241', 18, 'NORMAL', 'FAILED', 'Mutare Wholesale Market', null],
    ];
    return ok<T>(rows.map((r, i) => ({ id: 500 + i, fromUserId: id, toUserId: 102 + i, paymentRef: r[0], amount: r[1], currency: 'USD', status: r[3], type: r[2], createdDate: minsAgo(60 + i * 2880), escrow: r[5] ? { status: r[5], releaseCondition: 'Buyer confirms delivery' } : null, splits: [] })));
  }

  // ---- merchant
  if (p === '/api/v1/catalog/browse') {
    const cat = q.get('category');
    const items = state.inventory
      .filter((i) => i.quantity > 0 && (!cat || i.category.toLowerCase() === cat.toLowerCase()))
      .map((i) => ({ inventoryId: i.id, merchantId: i.merchantId, merchantName: MERCHANTS[i.merchantId], productName: i.productName, category: i.category, brand: i.brand, sizeLabel: i.sizeLabel, unitPrice: i.unitPrice, currency: i.currency, quantityAvailable: i.quantity, imageUrl: i.imageUrl, description: i.description }));
    return ok<T>({ items, total: items.length, page: 0, size: items.length });
  }
  if (p === '/api/v1/merchants/mine') {
    const shop = SHOP_OF_OWNER[user.id];
    return ok<T>(shop ? [{ id: shop, name: MERCHANTS[shop] }] : []);
  }
  if ((m = /^\/api\/inventory\/(\d+)$/.exec(p)) && method === 'GET') return ok<T>(state.inventory.filter((i) => i.merchantId === Number(m![1])));
  if ((m = /^\/api\/dashboard\/(\d+)$/.exec(p))) {
    const s = salesFor(Number(m[1]));
    const now = Date.now();
    const within = (ms: number) => s.filter((x) => now - Date.parse(x.timestamp) <= ms);
    const sum = (a: typeof s) => Math.round(a.reduce((t, x) => t + x.amount, 0) * 100) / 100;
    return ok<T>({ merchantId: Number(m[1]), totalSales: sum(s), dailySales: sum(within(86_400_000)), weeklySales: sum(within(7 * 86_400_000)), totalTransactions: s.length, dailyTransactions: within(86_400_000).length, weeklyTransactions: within(7 * 86_400_000).length });
  }
  if ((m = /^\/api\/merchants\/(\d+)\/sales$/.exec(p))) return ok<T>(salesFor(Number(m[1])));
  if ((m = /^\/api\/v1\/merchants\/(\d+)\/listing-drafts$/.exec(p)) && method === 'POST') {
    const id = state.nextDraft++;
    state.drafts.set(id, { merchantId: Number(m[1]), ...(body.content ?? {}) });
    return ok<T>({ id, status: 'DRAFT' }, {}, 201);
  }
  if ((m = /^\/api\/v1\/listing-drafts\/(\d+)\/publish$/.exec(p))) {
    const d = state.drafts.get(Number(m[1]));
    if (!d) return null;
    const item: Inv = { id: state.nextInv++, merchantId: d.merchantId, productName: d.productName, quantity: d.quantity ?? 0, unitPrice: d.unitPrice ?? 0, currency: d.currency ?? 'USD', category: d.category ?? 'Other', description: d.description ?? '', brand: null, sizeLabel: null, imageUrl: productPhoto(d.productName) };
    state.inventory.unshift(item);
    return ok<T>(item);
  }
  if ((m = /^\/api\/v1\/inventory\/(\d+)$/.exec(p))) {
    const idx = state.inventory.findIndex((i) => i.id === Number(m![1]));
    if (idx < 0) return null;
    if (method === 'DELETE') {
      state.inventory.splice(idx, 1);
      return ok<T>(undefined, {}, 204);
    }
    const cur = state.inventory[idx];
    state.inventory[idx] = { ...cur, productName: body.productName, category: body.category ?? cur.category, description: body.description ?? cur.description, unitPrice: body.unitPrice, quantity: body.quantity };
    return ok<T>(state.inventory[idx]);
  }

  // ---- ZivaAI
  if (p === '/api/v1/ai/chat' && method === 'POST') {
    const last = [...(body.messages ?? [])].reverse().find((x: Json) => x.role === 'user');
    return ok<T>({ reply: reply(String(last?.content ?? ''), String(body.portal ?? 'customer')), aiGenerated: true, notice: 'Demo mode: scripted reply.' });
  }
  return null;
}