import { Router } from 'express';
import { httpError } from '../services/productService.js';

const router = Router();
router.get('/', async (req, res) => {
  const url = URL.parse ? URL.parse(req.query.url) : new URL(req.query.url);
  // Only allow the product CDN, so this cannot be used to fetch arbitrary addresses
  if (url?.protocol !== 'https:' || url.hostname !== 'cdn.dummyjson.com') throw httpError(400, 'Invalid image URL');
  const upstream = await fetch(url, { redirect: 'error' });
  if (!upstream.ok) throw httpError(502, 'Image unavailable');
  res.set('Cache-Control', 'public, max-age=86400');
  res.type(upstream.headers.get('content-type') || 'image/webp');
  res.send(Buffer.from(await upstream.arrayBuffer()));
});
export default router;
