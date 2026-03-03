const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.get('/', verifyToken, wishlistController.getWishlistItems);
router.post('/', verifyToken, wishlistController.addToWishlist);
router.delete('/:id', verifyToken, wishlistController.removeFromWishlist);

module.exports = router;
