const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// User actions
router.post('/checkout', verifyToken, orderController.createOrder);
router.get('/history', verifyToken, orderController.getOrderHistory);
router.get('/:id/details', verifyToken, orderController.getOrderDetails);

// Admin actions
router.get('/all', verifyToken, isAdmin, orderController.getAllOrders);
router.put('/:id/status', verifyToken, isAdmin, orderController.updateOrderStatus);

module.exports = router;
