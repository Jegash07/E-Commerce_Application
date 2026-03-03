const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, cartController.getCartItems);
router.post('/', verifyToken, cartController.addToCart);
router.put('/:id', verifyToken, cartController.updateQuantity);
router.delete('/:id', verifyToken, cartController.removeFromCart);

module.exports = router;
