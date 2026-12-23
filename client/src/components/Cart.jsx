import { useEffect, useRef } from 'react';
import CartItem from './CartItem.jsx';
import CartSummary from './CartSummary.jsx';

export default function Cart({ items, summary, busy, error, onUpdate, onRemove, onClear, onClose }) {
  const ref = useRef(null);
  useEffect(() => ref.current.showModal(), []);
  return (
    <dialog ref={ref} className="drawer" onClose={onClose}>
      <div className="row">
        <h2>Your cart</h2>
        <button onClick={onClose}>Close</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {!items.length && <p>Your cart is empty. Add a product to get started.</p>}
      {items.map((i) => (
        <CartItem key={i.id} item={i} busy={busy} onUpdate={onUpdate} onRemove={onRemove} />
      ))}
      {items.length > 0 && summary && <CartSummary summary={summary} busy={busy} onClear={onClear} />}
    </dialog>
  );
}
