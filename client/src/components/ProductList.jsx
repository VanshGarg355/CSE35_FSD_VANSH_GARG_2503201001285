import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, loading, ...actions }) {
  if (loading) return <p className="status">Loading products…</p>;
  if (!products.length) return <p className="status">No products found. Try another search.</p>;
  return (
    <main className="grid">
      {products.map((p) => <ProductCard key={p.id} product={p} {...actions} />)}
    </main>
  );
}
