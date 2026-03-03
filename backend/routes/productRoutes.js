const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Public
router.get('/', productController.getAllProducts);
router.get('/categories', productController.getAllCategories);
router.get('/:id', productController.getProductById);

// Admin only
router.post('/', verifyToken, isAdmin, productController.addProduct);
router.put('/:id', verifyToken, isAdmin, productController.updateProduct);
router.delete('/:id', verifyToken, isAdmin, productController.deleteProduct);

module.exports = router;
