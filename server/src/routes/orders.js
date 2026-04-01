const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.post('/', orderController.createOrder);
router.get('/track/:orderId', orderController.trackOrder);
router.post('/:orderId/payment', upload.single('screenshot'), orderController.submitPayment);

// Admin routes
router.get('/', auth, orderController.getAllOrders);
router.put('/:id/status', auth, orderController.updateOrderStatus);

module.exports = router;
