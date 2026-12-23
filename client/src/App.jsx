import { useEffect, useState } from 'react';
import { api } from './api.js';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import ProductModal from './components/ProductModal.jsx';
import Cart from './components/Cart.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const refreshCart = async () => {
    const [cart, totals] = await Promise.all([api.cart(), api.summary()]);
    setItems(cart);
    setSummary(totals);
  };

  useEffect(() => {
    refreshCart().catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        setProducts(await api.products(query.trim(), controller.signal));
        setError('');
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      }
      if (!controller.signal.aborted) setLoading(false);
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const change = async (action) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (e) {
      setError(e.message);
    }
    await refreshCart().catch((e) => setError(e.message));
    setBusy(false);
  };

  const add = (id) => change(() => api.add(id));
  const open = (id) => api.product(id).then(setSelected).catch((e) => setError(e.message));

  return (
    <>
      <Header query={query} onSearch={setQuery} count={summary?.itemCount ?? 0} onCart={() => setCartOpen(true)} />
      {error && <p className="error" role="alert">{error}</p>}
      <ProductList products={products} loading={loading} busy={busy} onAdd={add} onOpen={open} />
      {selected && <ProductModal product={selected} busy={busy} onAdd={add} onClose={() => setSelected(null)} />}
      {cartOpen && (
        <Cart
          items={items}
          summary={summary}
          busy={busy}
          error={error}
          onUpdate={(id, qty) => change(() => api.update(id, qty))}
          onRemove={(id) => change(() => api.remove(id))}
          onClear={() => change(api.clear)}
          onClose={() => setCartOpen(false)}
        />
      )}
    </>
  );
}
