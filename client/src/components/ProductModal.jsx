import { useEffect, useRef } from 'react';
import { imageUrl } from '../api.js';

export default function ProductModal({ product, busy, onAdd, onClose }) {
  const ref = useRef(null);
  useEffect(() => ref.current.showModal(), []);
  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <button onClick={onClose}>Close</button>
      <img src={imageUrl(product.thumbnail)} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Rated {product.rating} out of 5. {product.stock} in stock.</p>
      <strong>${product.price.toFixed(2)}</strong>
      <button className="primary" disabled={busy || product.stock < 1}
        onClick={() => { onAdd(product.id); onClose(); }}>Add to cart</button>
    </dialog>
  );
}
