import express from 'express';
import products from './routes/products.js';
import cart from './routes/cart.js';
import image from './routes/image.js';

const app = express();
app.use(express.json());
app.use('/products', products);
app.use('/cart', cart);
app.use('/image', image);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : err.message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
