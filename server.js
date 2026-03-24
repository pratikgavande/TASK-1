const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory data
let products = [];
let idCounter = 1;

// ✅ GET /products
app.get('/products', (req, res) => {
  res.json(products);
});

// ✅ POST /products
app.post('/products', (req, res) => {
  const name = req.body?.name;
  const price = req.body?.price;

  if (!name || !price) {
    return res.status(400).json({ error: "Name and price required" });
  }

  const newProduct = {
    id: idCounter++,
    name,
    price
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// ✅ PUT /products/:id
app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  if (req.body.name) product.name = req.body.name;
  if (req.body.price) product.price = req.body.price;

  res.json(product);
});

// ✅ DELETE /products/:id
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  products.splice(index, 1);
  res.json({ message: "Product deleted" });
});

// Global error handler
app.use((err, req, res, next) => {
  res.status(500).json({ error: "Something went wrong" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});