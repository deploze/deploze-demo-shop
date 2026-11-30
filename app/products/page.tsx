import { formatPrice, products } from '@/lib/products';
import { AddToCartButton } from './add-to-cart-button';

export default function ProductsPage() {
  return (
    <>
      <h1>Products</h1>
      <ul className="grid">
        {products.map((product) => (
          <li key={product.id} className="card">
            <h2>{product.name}</h2>
            <p className="muted">{product.description}</p>
            <div className="row">
              <strong>{formatPrice(product.priceCents)}</strong>
              <AddToCartButton productId={product.id} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
