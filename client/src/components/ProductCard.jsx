import { imageUrl } from '../api.js';

export default function ProductCard({ product, busy, onAdd, onOpen }) {
  return (
    <article className="card">
      <button className="preview" onClick={() => onOpen(product.id)}>
        <img src={imageUrl(product.thumbnail)} alt="" loading="lazy" />
        <span>{product.title}</span>
      </button>
      <strong>${product.price.toFixed(2)}</strong>
      <button className="primary" disabled={busy || product.stock < 1} onClick={() => onAdd(product.id)}>
        {product.stock < 1 ? 'Out of stock' : 'Add to cart'}
      </button>
    </article>
  );
}
