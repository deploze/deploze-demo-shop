export type CartItem = {
  productId: string;
  quantity: number;
};

const STORAGE_KEY = 'demo-shop-cart';

// New visitors start with a couple of items so checkout has something to show.
export const STARTER_CART: CartItem[] = [
  { productId: 'sku_1001', quantity: 1 },
  { productId: 'sku_1003', quantity: 2 },
];

export function loadCart(): CartItem[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Storage blocked or corrupt: fall through to the starter cart.
  }
  return STARTER_CART;
}

export function saveCart(cart: CartItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore: the cart just won't persist.
  }
}

export function addToCart(productId: string): void {
  const cart = loadCart();
  const existing = cart.find((item) => item.productId === productId);
  const next = existing
    ? cart.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item,
      )
    : [...cart, { productId, quantity: 1 }];
  saveCart(next);
}
