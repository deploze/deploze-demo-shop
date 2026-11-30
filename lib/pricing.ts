import type { CartItem } from './cart';
import { products, type Product } from './products';

export const FREE_SHIPPING_FROM_CENTS = 5000;
export const SHIPPING_CENTS = 500;

export type PricedLine = {
  product: Product;
  quantity: number;
  lineCents: number;
};

export type PricedCart = {
  lines: PricedLine[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
};

const catalog = new Map(products.map((product) => [product.slug, product]));

export function priceCart(items: CartItem[]): PricedCart {
  const lines = items.map((item) => {
    const product = catalog.get(item.productId);
    if (!product) throw new Error(`Unknown product in cart: ${item.productId}`);
    return { product, quantity: item.quantity, lineCents: product.priceCents * item.quantity };
  });

  const subtotalCents = lines.reduce((sum, line) => sum + line.lineCents, 0);
  const shippingCents = subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;

  return { lines, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}
