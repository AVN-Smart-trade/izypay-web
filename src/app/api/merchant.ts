import { productPhoto, productPlaceholder } from '../lib/images';
import { serviceRequest } from './gateway';

/** Product as the pages use it. Built from the merchant-service catalogue (see mapOffer / mapInventory). */
export interface InventoryResponse {
  id: number;
  merchantId: number;
  merchantName?: string;
  productId: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  quantity: number;
  status: string;
  category: string;
  brand?: string;
  sizeLabel?: string;
  imageUrl: string;
}

export interface MerchantResponse {
  id: number;
  name: string;
  ownerId: number;
}

export interface MyMerchant {
  id: number;
  name: string;
}

export interface DashboardResponse {
  merchantId: number;
  totalSales: number;
  dailySales: number;
  weeklySales: number;
  totalTransactions: number;
  dailyTransactions: number;
  weeklyTransactions: number;
}

export interface SaleResponse {
  id: number;
  merchantId: number;
  amount: number;
  timestamp: string;
}

interface BackendOffer {
  inventoryId: number;
  merchantId: number;
  merchantName: string | null;
  productName: string;
  category: string | null;
  brand: string | null;
  sizeLabel: string | null;
  unitPrice: number;
  currency: string | null;
  quantityAvailable: number;
  imageUrl: string | null;
  description: string | null;
}

interface BackendInventory {
  id: number;
  merchantId: number;
  productName: string;
  quantity: number;
  unitPrice?: number | null;
  currency?: string | null;
  category?: string | null;
  description?: string | null;
  brand?: string | null;
  sizeLabel?: string | null;
  imageUrl?: string | null;
}

function mapOffer(o: BackendOffer): InventoryResponse {
  return {
    id: o.inventoryId,
    merchantId: o.merchantId,
    merchantName: o.merchantName ?? undefined,
    productId: `INV-${o.inventoryId}`,
    name: o.productName,
    description: o.description ?? '',
    price: Number(o.unitPrice),
    currency: o.currency ?? 'USD',
    quantity: o.quantityAvailable,
    status: o.quantityAvailable > 0 ? 'ACTIVE' : 'OUT_OF_STOCK',
    category: o.category ?? 'Other',
    brand: o.brand ?? undefined,
    sizeLabel: o.sizeLabel ?? undefined,
    imageUrl: productPhoto(o.productName) ?? o.imageUrl ?? productPlaceholder(`inv-${o.inventoryId}`),
  };
}

function mapInventory(i: BackendInventory): InventoryResponse {
  return {
    id: i.id,
    merchantId: i.merchantId,
    productId: `INV-${i.id}`,
    name: i.productName,
    description: i.description ?? '',
    price: i.unitPrice == null ? 0 : Number(i.unitPrice),
    currency: i.currency ?? 'USD',
    quantity: i.quantity,
    status: i.quantity > 0 ? 'ACTIVE' : 'OUT_OF_STOCK',
    category: i.category ?? 'Other',
    brand: i.brand ?? undefined,
    sizeLabel: i.sizeLabel ?? undefined,
    imageUrl: productPhoto(i.productName) ?? i.imageUrl ?? productPlaceholder(`inv-${i.id}`),
  };
}

/** Everything currently in stock across all merchants. */
export async function getMarketplaceProducts(category?: string): Promise<InventoryResponse[]> {
  const q = new URLSearchParams({ size: '100' });
  if (category) q.set('category', category);
  const { data } = await serviceRequest<{ items: BackendOffer[] }>('merchant-service', `/api/v1/catalog/browse?${q}`);
  return data.items.map(mapOffer);
}

/** One merchant's own stock list (vendor portal). */
export async function getInventory(merchantId: number): Promise<InventoryResponse[]> {
  const { data } = await serviceRequest<BackendInventory[]>('merchant-service', `/api/inventory/${merchantId}`);
  return data.map(mapInventory);
}

/** The shops owned by the signed-in user. */
export async function getMyMerchants(): Promise<MyMerchant[]> {
  const { data } = await serviceRequest<MyMerchant[]>('merchant-service', '/api/v1/merchants/mine');
  return data;
}

export async function getMerchant(id: number): Promise<MerchantResponse> {
  const { data } = await serviceRequest<MerchantResponse>('merchant-service', `/api/merchants/${id}`);
  return data;
}

export async function getDashboard(merchantId: number): Promise<DashboardResponse> {
  const { data } = await serviceRequest<DashboardResponse>('merchant-service', `/api/dashboard/${merchantId}`);
  return data;
}

export async function getSales(merchantId: number): Promise<SaleResponse[]> {
  const { data } = await serviceRequest<SaleResponse[]>('merchant-service', `/api/merchants/${merchantId}/sales`);
  return data;
}
export interface ProductInput {
  name: string;
  category: string;
  description?: string;
  price: number;
  quantity: number;
  currency?: string;
}

/** Creates a draft with the merchant's own price and stock, then publishes it (the merchant confirms by saving). */
export async function createListing(merchantId: number, p: ProductInput): Promise<void> {
  const { data: draft } = await serviceRequest<{ id: number }>('merchant-service', `/api/v1/merchants/${merchantId}/listing-drafts`, {
    method: 'POST',
    body: {
      content: {
        productName: p.name,
        category: p.category,
        description: p.description,
        unitPrice: p.price,
        currency: p.currency ?? 'USD',
        quantity: p.quantity,
      },
      source: 'MANUAL',
    },
  });
  await serviceRequest('merchant-service', `/api/v1/listing-drafts/${draft.id}/publish`, { method: 'POST', body: { confirm: true } });
}

export async function updateProduct(id: number, p: ProductInput): Promise<void> {
  await serviceRequest('merchant-service', `/api/v1/inventory/${id}`, {
    method: 'PUT',
    body: { productName: p.name, category: p.category, description: p.description, unitPrice: p.price, quantity: p.quantity },
  });
}

export async function deleteProduct(id: number): Promise<void> {
  await serviceRequest<void>('merchant-service', `/api/v1/inventory/${id}`, { method: 'DELETE' });
}