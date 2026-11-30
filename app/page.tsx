import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <h1>Small goods, shipped fast.</h1>
      <p className="muted">
        This is a demo shop for <a href="https://deploze.com">Deploze</a>, which watches each deploy of it and
        reports whether the deploy is healthy. There are no real products, payments or orders.
      </p>
      <p>
        <Link href="/products" className="button">
          Browse products
        </Link>
      </p>
    </>
  );
}
