const Order = require('../models/Order');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { username, serviceType, package, contentLink, notes } = req.body;
    
    // Simple ID generator (IST-XXXX)
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `IST-${randomNum}`;

    const newOrder = new Order({
      orderId,
      username,
      serviceType,
      package,
      contentLink,
      notes,
      status: 'Pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Track order (Public)
exports.trackOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Exclude adminNotes and sensitive data, although order isn't very sensitive
    const { orderId, username, serviceType, package, status, createdAt } = order;
    res.json({ orderId, username, serviceType, package, status, createdAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Payment Details (Public)
exports.submitPayment = async (req, res) => {
  try {
    const { transactionId } = req.body;
    let paymentScreenshot = null;

    if (req.file) {
      paymentScreenshot = `/uploads/${req.file.filename}`;
    }

    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.transactionId = transactionId;
    if (paymentScreenshot) {
      order.paymentScreenshot = paymentScreenshot;
    }
    order.status = 'Payment Submitted';

    const savedOrder = await order.save();
    res.json(savedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all orders (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update order status (Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (status) order.status = status;
    if (adminNotes !== undefined) order.adminNotes = adminNotes;

    const savedOrder = await order.save();
    res.json(savedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
