import { Router } from 'express';
import { getAll, getById, search } from '../services/productService.js';

const router = Router();
router.get('/', async (req, res) => res.json(await getAll()));
router.get('/search', async (req, res) => res.json(await search(req.query.q))); // must precede /:id
router.get('/:id', async (req, res) => res.json(await getById(req.params.id)));
export default router;
