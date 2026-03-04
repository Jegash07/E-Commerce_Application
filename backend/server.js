const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const initDB = require('./config/init_db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Init DB
const dbReadyPromise = initDB().catch(err => {
    console.error('Database Initialization Error:', err);
});

// Middleware to block requests until DB is fully seeded/ready
app.use(async (req, res, next) => {
    try {
        await dbReadyPromise;
        next();
    } catch (e) {
        next(e);
    }
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/wishlist', require('./routes/wishlistRoutes'));

// Serve static files internally only if NOT on Vercel
if (!process.env.VERCEL) {
    const distPath = path.resolve(__dirname, '../dist');
    app.use(express.static(distPath));

    // Fallback for React (SPA)
    app.use((req, res, next) => {
        if (req.originalUrl.startsWith('/api')) {
            return next();
        }
        res.sendFile(path.join(distPath, 'index.html'));
    });
}



// Start Server
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Integrated E-Commerce Server running on port ${PORT}`);
    });
}

module.exports = app;
