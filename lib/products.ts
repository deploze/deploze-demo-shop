import catalog from '@/data/products.json';

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
};

export const products: Product[] = catalog;

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
