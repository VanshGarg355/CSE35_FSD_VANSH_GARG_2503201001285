const SOURCE = 'https://dummyjson.com/products';
const TTL = 5 * 60 * 1000;
let cache = { at: 0, items: [] };

export const httpError = (status, message) => Object.assign(new Error(message), { status });

const proxied = (url) => `/image?url=${encodeURIComponent(url)}`;

export async function getAll() {
  if (cache.items.length && Date.now() - cache.at < TTL) return cache.items;
  const res = await fetch(`${SOURCE}?limit=0`).catch(() => null);
  if (!res?.ok) throw httpError(502, 'Product source is unavailable');
  const { products } = await res.json();
  cache = {
    at: Date.now(),
    items: products.map((p) => ({ ...p, thumbnail: proxied(p.thumbnail), images: p.images.map(proxied) })),
  };
  return cache.items;
}

export async function getById(id) {
  const product = (await getAll()).find((p) => p.id === Number(id));
  if (!product) throw httpError(404, 'Product not found');
  return product;
}

export async function search(q = '') {
  const term = String(q).trim().toLowerCase();
  return (await getAll()).filter((p) =>
    [p.title, p.description, p.category].some((v) => v.toLowerCase().includes(term))
  );
}
