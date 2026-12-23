import { imageUrl } from '../api.js';

export default function CartItem({ item, busy, onUpdate, onRemove }) {
  const { id, title, price, quantity, stock, thumbnail } = item;
  return (
    <div className="item">
      <img src={imageUrl(thumbnail)} alt="" />
      <div>
        <p>{title}</p>
        <p>${(price * quantity).toFixed(2)}</p>
        <div className="row">
          <button aria-label="Decrease quantity" disabled={busy || quantity <= 1} onClick={() => onUpdate(id, quantity - 1)}>−</button>
          <span>{quantity}</span>
          <button aria-label="Increase quantity" disabled={busy || quantity >= stock} onClick={() => onUpdate(id, quantity + 1)}>+</button>
          <button disabled={busy} onClick={() => onRemove(id)}>Remove</button>
        </div>
      </div>
    </div>
  );
}
