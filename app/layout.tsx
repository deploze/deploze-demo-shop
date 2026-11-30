import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Deploze Demo Shop',
  description: 'A small demo shop monitored by Deploze. No real orders or payments.',
};

// Render every page per request so each view reaches the server, where the
// Deploze SDK records it.
export const dynamic = 'force-dynamic';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="banner">
          Demo app for <a href="https://deploze.com">Deploze</a>. Nothing here is for sale.
        </div>
        <header className="header">
          <Link href="/" className="logo">
            Demo Shop
          </Link>
          <nav>
            <Link href="/products">Products</Link>
            <Link href="/checkout">Checkout</Link>
          </nav>
        </header>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
