const express = require('express')
const router = express.Router()
const Order = require('../models/order.model')
const Product = require('../models/product.model')

router.post('/', async (req, res) => {
  const { items, customer } = req.body
  if (!items || !items.length) return res.status(400).json({ message: 'No items provided' })

  let total = 0
  const orderItems = []
  for (const it of items) {
    const prod = await Product.findById(it.product)
    if (!prod) return res.status(400).json({ message: `Product ${it.product} not found` })
    orderItems.push({ product: prod._id, quantity: it.quantity, price: prod.price })
    total += prod.price * it.quantity
  }

  const order = await Order.create({ items: orderItems, customer, total })
  res.status(201).json({ order })
})

module.exports = router
