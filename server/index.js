import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Lightweight in-memory store for Cart & Wishlist
let cart = [];
let wishlist = [];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// --- CART ENDPOINTS ---
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.post('/api/cart', (req, res) => {
  const { product, selectedSize } = req.body;
  if (!product || !product.id) {
    return res.status(400).json({ error: 'Invalid product' });
  }
  const size = selectedSize || product.sizes?.[0] || 'Standard';
  const existing = cart.find(
    (item) => item.id === product.id && item.selectedSize === size
  );
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, selectedSize: size, quantity: 1 });
  }
  res.json(cart);
});

app.patch('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const { selectedSize, delta } = req.body;
  cart = cart
    .map((item) => {
      if (item.id === id && item.selectedSize === selectedSize) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    })
    .filter(Boolean);
  res.json(cart);
});

app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const { selectedSize } = req.query;
  cart = cart.filter(
    (item) => !(item.id === id && item.selectedSize === selectedSize)
  );
  res.json(cart);
});

app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json(cart);
});

// --- WISHLIST ENDPOINTS ---
app.get('/api/wishlist', (req, res) => {
  res.json(wishlist);
});

app.post('/api/wishlist/toggle', (req, res) => {
  const { product } = req.body;
  if (!product || !product.id) {
    return res.status(400).json({ error: 'Invalid product' });
  }
  const exists = wishlist.some((item) => item.id === product.id);
  if (exists) {
    wishlist = wishlist.filter((item) => item.id !== product.id);
  } else {
    wishlist.push(product);
  }
  res.json(wishlist);
});

app.listen(PORT, () => {
  console.log(`Aurelia Express server running on http://localhost:${PORT}`);
});
