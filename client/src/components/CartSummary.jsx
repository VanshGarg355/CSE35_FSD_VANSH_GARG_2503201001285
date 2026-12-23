export default function CartSummary({ summary, busy, onClear }) {
  return (
    <section className="summary">
      <p className="row"><span>Subtotal</span><span>${summary.subtotal.toFixed(2)}</span></p>
      <p className="row"><span>Discount</span><span>−${summary.discount.toFixed(2)}</span></p>
      <p className="row total"><span>Total</span><span>${summary.total.toFixed(2)}</span></p>
      <button disabled={busy} onClick={onClear}>Empty cart</button>
    </section>
  );
}
