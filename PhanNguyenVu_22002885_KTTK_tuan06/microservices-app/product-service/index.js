const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://product-db:27017/products');

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  stock: Number,
});

const Product = mongoose.model('Product', ProductSchema);

// CRUD APIs
app.post('/products', async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

app.listen(3001, () => console.log('Product Service running'));