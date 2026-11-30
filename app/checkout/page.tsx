'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { loadCart, saveCart, type CartItem } from '@/lib/cart';
import { formatPrice, getProduct } from '@/lib/products';

const FREE_SHIPPING_FROM_CENTS = 5000;
const SHIPPING_CENTS = 500;

type Status =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'done'; orderId: string; totalCents: number }
  | { state: 'error'; message: string };

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[] | null>(null);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  useEffect(() => {
    setCart(loadCart());
  }, []);

  if (!cart) {
    return (
      <>
        <h1>Checkout</h1>
        <p className="muted">Loading your cart…</p>
      </>
    );
  }

  const lines = cart.flatMap((item) => {
    const product = getProduct(item.productId);
    return product ? [{ product, quantity: item.quantity, lineCents: product.priceCents * item.quantity }] : [];
  });
  const subtotalCents = lines.reduce((sum, line) => sum + line.lineCents, 0);
  const shippingCents = subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
  const totalCents = subtotalCents + shippingCents;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ state: 'submitting' });
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: form.get('name'), email: form.get('email'), items: cart }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error ?? `Checkout failed (${response.status})`);
      setStatus({ state: 'done', orderId: result.orderId, totalCents: result.totalCents });
      saveCart([]);
    } catch (error) {
      setStatus({ state: 'error', message: error instanceof Error ? error.message : 'Checkout failed' });
    }
  }

  if (status.state === 'done') {
    return (
      <>
        <h1>Thanks!</h1>
        <p className="notice">
          Order <strong>{status.orderId}</strong> placed for {formatPrice(status.totalCents)}. (It&apos;s a demo:
          nothing was charged or shipped.)
        </p>
        <Link href="/products">Keep browsing</Link>
      </>
    );
  }

  return (
    <>
      <h1>Checkout</h1>
      <section className="card" style={{ maxWidth: 420, marginBottom: 24 }}>
        {lines.map((line) => (
          <div key={line.product.id} className="row">
            <span>
              {line.product.name} × {line.quantity}
            </span>
            <span>{formatPrice(line.lineCents)}</span>
          </div>
        ))}
        <div className="row muted">
          <span>Shipping</span>
          <span>{shippingCents === 0 ? 'Free' : formatPrice(shippingCents)}</span>
        </div>
        <div className="row total">
          <span>Total</span>
          <span>{formatPrice(totalCents)}</span>
        </div>
      </section>

      <form onSubmit={submit}>
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <button type="submit" disabled={status.state === 'submitting' || lines.length === 0}>
          {status.state === 'submitting' ? 'Placing order…' : `Place order · ${formatPrice(totalCents)}`}
        </button>
        {status.state === 'error' && <p className="notice error">{status.message}</p>}
      </form>
    </>
  );
}
