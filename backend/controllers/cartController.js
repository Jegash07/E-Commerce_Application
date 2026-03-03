const pool = require('../config/db');

// Get user's cart
exports.getCartItems = async (req, res) => {
    const userId = req.user.id;
    try {
        const [items] = await pool.query(
            'SELECT c.id as cart_id, p.*, c.quantity FROM cart c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?',
            [userId]
        );
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add to cart
exports.addToCart = async (req, res) => {
    const { product_id, quantity } = req.body;
    const userId = req.user.id;
    try {
        // Check if item already exists
        const [existing] = await pool.query('SELECT * FROM cart WHERE user_id = ? AND product_id = ?', [userId, product_id]);
        if (existing.length > 0) {
            await pool.query('UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?', [quantity || 1, userId, product_id]);
        } else {
            await pool.query('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)', [userId, product_id, quantity || 1]);
        }
        res.status(201).json({ message: 'Item added to cart' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update cart quantity
exports.updateQuantity = async (req, res) => {
    const { id } = req.params;
    const { quantity } = req.body;
    try {
        await pool.query('UPDATE cart SET quantity = ? WHERE id = ?', [quantity, id]);
        res.json({ message: 'Quantity updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Remove from cart
exports.removeFromCart = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM cart WHERE id = ?', [id]);
        res.json({ message: 'Item removed from cart' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
