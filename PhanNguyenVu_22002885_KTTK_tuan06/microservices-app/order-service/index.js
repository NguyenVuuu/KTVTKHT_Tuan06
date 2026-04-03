const express = require('express');
const mongoose = require('mongoose');
const amqp = require('amqplib');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://order-db:27017/orders');

const Order = mongoose.model('Order', {
  productId: String,
  customerId: String,
  status: String,
});

let channel;

// Kết nối RabbitMQ
async function connectQueue() {
  const conn = await amqp.connect('amqp://rabbitmq');
  channel = await conn.createChannel();
  await channel.assertQueue('order_created');
}
connectQueue();

// Tạo order
app.post('/orders', async (req, res) => {
  const order = await Order.create({
    ...req.body,
    status: 'CREATED',
  });

  // Gửi message
  channel.sendToQueue(
    'order_created',
    Buffer.from(JSON.stringify(order))
  );

  res.json(order);
});

app.listen(3003, () => console.log('Order Service running'));