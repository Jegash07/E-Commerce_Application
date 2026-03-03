const pool = require('../config/db');

// Create a new order
exports.createOrder = async (req, res) => {
    const userId = req.user.id;
    const { total_amount, payment_method } = req.body;

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. Create order
        const [orderResult] = await connection.query(
            'INSERT INTO orders (user_id, total_amount, payment_method, status, payment_status) VALUES (?, ?, ?, ?, ?)',
            [userId, total_amount, payment_method || 'AMAZON PAY', 'pending', 'unpaid']
        );
        const orderId = orderResult.insertId;

        // 2. Get cart items to move to order_details
        const [cartItems] = await connection.query(
            'SELECT product_id, quantity FROM cart WHERE user_id = ?',
            [userId]
        );

        if (cartItems.length === 0) {
            throw new Error('Cart is empty.');
        }

        for (const item of cartItems) {
            // Check stock
            const [product] = await connection.query('SELECT price, stock FROM products WHERE id = ?', [item.product_id]);
            if (product[0].stock < item.quantity) {
                throw new Error(`Insufficient stock for product ID ${item.product_id}`);
            }

            // Insert into order_details
            await connection.query(
                'INSERT INTO order_details (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.product_id, item.quantity, product[0].price]
            );

            // Update stock
            await connection.query(
                'UPDATE products SET stock = stock - ? WHERE id = ?',
                [item.quantity, item.product_id]
            );
        }

        // 3. Clear cart
        await connection.query('DELETE FROM cart WHERE user_id = ?', [userId]);

        // 4. Simulate Payment with Amazon Pay (Mock logic)
        // In reality, this would involve redirecting to Amazon Pay and handling a callback.
        // We will mark it as paid for this demo.
        await connection.query(
            'UPDATE orders SET payment_status = ?, status = ? WHERE id = ?',
            ['paid', 'processing', orderId]
        );

        await connection.commit();
        res.status(201).json({ message: 'Order created successfully', orderId });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
};

// Get order history
exports.getOrderHistory = async (req, res) => {
    const userId = req.user.id;
    try {
        const [orders] = await pool.query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single order details
exports.getOrderDetails = async (req, res) => {
    const { id } = req.params;
    try {
        const [items] = await pool.query(
            'SELECT od.*, p.name, p.image_url FROM order_details od JOIN products p ON od.product_id = p.id WHERE od.order_id = ?',
            [id]
        );
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const [orders] = await pool.query(
            'SELECT o.*, u.name as user_name FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC'
        );
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Admin: Update order status
exports.updateOrderStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: 'Order status updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
