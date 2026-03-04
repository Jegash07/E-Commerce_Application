const pool = require('../config/db');

// Get wishlist items
exports.getWishlistItems = async (req, res) => {
    const userId = req.user.id;
    try {
        const [items] = await pool.query(
            'SELECT w.id as wishlist_id, p.* FROM wishlist w JOIN products p ON w.product_id = p.id WHERE w.user_id = ?',
            [userId]
        );
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Add to wishlist
exports.addToWishlist = async (req, res) => {
    const { product_id } = req.body;
    const userId = req.user.id;
    try {
        await pool.query('INSERT OR IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)', [userId, product_id]);
        res.status(201).json({ message: 'Item added to wishlist' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Remove from wishlist
exports.removeFromWishlist = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM wishlist WHERE id = ?', [id]);
        res.json({ message: 'Item removed from wishlist' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
