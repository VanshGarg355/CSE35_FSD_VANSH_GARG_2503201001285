const BASE = '/api';

async function request(path, { body, ...options } = {}) {
  const res = await fetch(BASE + path, {
    ...options,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message || 'Cannot reach the server');
  return data;
}

export const imageUrl = (path) => BASE + path;

export const api = {
  products: (q, signal) => request(q ? `/products/search?q=${encodeURIComponent(q)}` : '/products', { signal }),
  product: (id) => request(`/products/${id}`),
  cart: () => request('/cart'),
  summary: () => request('/cart/summary'),
  add: (productId) => request('/cart', { method: 'POST', body: { productId, quantity: 1 } }),
  update: (id, quantity) => request(`/cart/${id}`, { method: 'PUT', body: { quantity } }),
  remove: (id) => request(`/cart/${id}`, { method: 'DELETE' }),
  clear: () => request('/cart', { method: 'DELETE' }),
};
