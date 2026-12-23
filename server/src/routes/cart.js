import { Router } from 'express';
import { getById, httpError } from '../services/productService.js';

const router = Router();
const cart = new Map(); // productId -> item
const money = (n) => Math.round(n * 100) / 100;
const list = () => [...cart.values()];

function checkQuantity(quantity, stock) {
  if (!Number.isInteger(quantity) || quantity < 1) throw httpError(400, 'Quantity must be a whole number, 1 or more');
  if (quantity > stock) throw httpError(400, `Only ${stock} in stock`);
}

function findItem(id) {
  const item = cart.get(Number(id));
  if (!item) throw httpError(404, 'Item is not in the cart');
  return item;
}

router.get('/', (req, res) => res.json(list()));

router.get('/summary', (req, res) => {
  const items = list();
  const subtotal = money(items.reduce((s, i) => s + i.price * i.quantity, 0));
  const discount = money(items.reduce((s, i) => s + (i.price * i.quantity * i.discountPercentage) / 100, 0));
  res.json({
    itemCount: items.reduce((s, i) => s + i.quantity, 0),
    subtotal,
    discount,
    total: money(subtotal - discount),
  });
});

router.post('/', async (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {};
  const p = await getById(productId);
  checkQuantity(quantity, p.stock);
  const total = (cart.get(p.id)?.quantity || 0) + quantity;
  checkQuantity(total, p.stock);
  const { id, title, price, discountPercentage, thumbnail, stock } = p;
  const item = { id, title, price, discountPercentage, thumbnail, stock, quantity: total };
  cart.set(id, item);
  res.status(201).json(item);
});

router.put('/:id', (req, res) => {
  const item = findItem(req.params.id);
  const { quantity } = req.body ?? {};
  checkQuantity(quantity, item.stock);
  item.quantity = quantity;
  res.json(item);
});

router.delete('/:id', (req, res) => {
  cart.delete(findItem(req.params.id).id);
  res.status(204).end();
});

router.delete('/', (req, res) => {
  cart.clear();
  res.status(204).end();
});

export default router;
