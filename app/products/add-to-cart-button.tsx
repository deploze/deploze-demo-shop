'use client';

import { useState } from 'react';
import { addToCart } from '@/lib/cart';

export function AddToCartButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(productId);
        setAdded(true);
      }}
    >
      {added ? 'Added' : 'Add to cart'}
    </button>
  );
}
