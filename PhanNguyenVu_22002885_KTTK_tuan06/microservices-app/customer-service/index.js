const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://customer-db:27017/customers');

const Customer = mongoose.model('Customer', {
  name: String,
  address: String,
  contact: String,
});

app.post('/customers', async (req, res) => {
  const c = await Customer.create(req.body);
  res.json(c);
});

app.get('/customers/:id', async (req, res) => {
  const c = await Customer.findById(req.params.id);
  res.json(c);
});

app.listen(3002, () => console.log('Customer Service running'));