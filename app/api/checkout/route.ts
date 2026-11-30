import { NextResponse } from 'next/server';
import type { CartItem } from '@/lib/cart';
import { getProduct } from '@/lib/products';

const FREE_SHIPPING_FROM_CENTS = 5000;
const SHIPPING_CENTS = 500;

type Order = {
  name: string;
  email: string;
  items: CartItem[];
};

function parseOrder(body: unknown): Order | string {
  if (!body || typeof body !== 'object') return 'Body must be a JSON object';
  const { name, email, items } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim() === '') return 'name is required';
  if (typeof email !== 'string' || !/^[^@\s]+@[^@\s]+$/.test(email)) return 'email is invalid';
  if (!Array.isArray(items) || items.length === 0) return 'items must be a non-empty array';

  for (const item of items) {
    if (!item || typeof item.productId !== 'string' || !getProduct(item.productId)) {
      return 'items contains an unknown product';
    }
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) {
      return 'quantity must be a whole number from 1 to 10';
    }
  }

  return {
    name: name.trim(),
    email,
    items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Body must be JSON' }, { status: 400 });
  }

  const order = parseOrder(body);
  if (typeof order === 'string') {
    return NextResponse.json({ ok: false, error: order }, { status: 400 });
  }

  const subtotalCents = order.items.reduce(
    (sum, item) => sum + getProduct(item.productId)!.priceCents * item.quantity,
    0,
  );
  const shippingCents = subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;

  // No payment and no database: the order exists only in this response.
  const orderId = `ord_${crypto.randomUUID().slice(0, 8)}`;
  return NextResponse.json({ ok: true, orderId, totalCents: subtotalCents + shippingCents });
}
