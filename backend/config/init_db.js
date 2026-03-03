const pool = require('./db');

const initDB = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Database connected successfully (SQLite).');

        // 1. Users table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(50) DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // 2. Categories table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL UNIQUE,
                description TEXT
            )
        `);

        // 3. Products table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                stock INT NOT NULL DEFAULT 0,
                category_id INT,
                image_url VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
            )
        `);

        // 4. Cart table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS cart (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INT,
                product_id INT,
                quantity INT NOT NULL DEFAULT 1,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);

        // 5. Orders table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INT,
                total_amount DECIMAL(10, 2) NOT NULL,
                status VARCHAR(50) DEFAULT 'pending',
                payment_status VARCHAR(50) DEFAULT 'unpaid',
                payment_method VARCHAR(50) DEFAULT 'AMAZON PAY',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // 6. OrderDetails table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS order_details (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INT,
                product_id INT,
                quantity INT NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);

        // 7. Wishlist table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS wishlist (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INT,
                product_id INT,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);

        console.log('All tables created successfully.');

        // 8. Seed categories if empty
        const [categories] = await connection.query('SELECT COUNT(*) as count FROM categories');
        if (categories[0].count === 0) {
            await connection.query(`
                INSERT OR IGNORE INTO categories (name, description) VALUES 
                ('Electronics', 'Latest gadgets and electronic devices'),
                ('Fashion', 'Trendy clothing and accessories'),
                ('Home & Living', 'Furniture and home decor items'),
                ('Beauty', 'Cosmetics and skincare products')
            `);
            console.log('Categories seeded.');
        }

        // 9. Seed products if empty
        const [products] = await connection.query('SELECT COUNT(*) as count FROM products');
        if (products[0].count === 0) {
            await connection.query(`
                INSERT OR IGNORE INTO products (name, description, price, stock, category_id, image_url) VALUES 
                ('Wireless Headphones', 'Premium noise-cancelling wireless headphones with 30-hour battery life.', 2999.00, 50, 1, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'),
                ('Smart Watch Series 7', 'Advanced health tracking and notification system.', 5499.00, 30, 1, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'),
                ('Gaming Keyboard', 'RGB backlight with tactile switches for precision gaming.', 4599.00, 40, 1, 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800'),
                ('Smart Home Camera', '1080p HD monitor with night vision and two-way audio.', 2499.00, 75, 1, 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800'),
                ('Wireless Mouse', 'Designed for comfort with precision tracking technology.', 1899.00, 65, 1, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800'),
                ('Portable Power Bank', '20000mAh capacity to keep all your devices fully charged.', 1499.00, 200, 1, 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=800'),
                
                ('Minimalist Leather Wallet', 'Genuine leather slim wallet with RFID protection.', 999.00, 100, 2, 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800'),
                ('Organic Cotton T-Shirt', 'Soft, breathable organic cotton t-shirt in various colors.', 499.00, 200, 2, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'),
                ('Classic Travel Backpack', 'Durable, water-resistant backpack optimized for everyday travel.', 1499.00, 120, 2, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800'),
                ('Polarized Sunglasses', 'Trendy sunglasses with 100% UV protection and polarized lenses.', 899.00, 80, 2, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800'),
                ('Running Sneakers', 'Lightweight and comfortable sports sneakers designed for professional athletes.', 3999.00, 60, 2, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800'),
                ('Men''s Formal Shirt', 'Classic fit cotton formal shirt for office wear.', 899.00, 120, 2, 'https://images.unsplash.com/photo-1596755094514-f87e32f85e23?auto=format&fit=crop&q=80&w=800'),
                
                ('Ceramic Coffee Mug', 'Hand-crafted ceramic mug with a matte finish.', 299.00, 150, 3, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=800'),
                ('Premium Desk Organizer', 'Elegant wooden finish to keep workspace completely clean.', 699.00, 110, 3, 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800'),
                ('Cotton Bath Towels Set', 'Ultra-soft, highly absorbent 100% cotton towels.', 1099.00, 100, 3, 'https://images.unsplash.com/photo-1620601552504-2b73ee16a495?auto=format&fit=crop&q=80&w=800'),
                ('Yoga Mat Extra Thick', 'Non-slip exercise mat perfect for yoga and pilates.', 799.00, 150, 3, 'https://images.unsplash.com/photo-1599557448889-4bc513b194a2?auto=format&fit=crop&q=80&w=800'),
                ('Scented Soy Candle', 'Relaxing vanilla scent with a clean, smooth burn.', 399.00, 80, 3, 'https://images.unsplash.com/photo-1602874801007-bd458cb6c975?auto=format&fit=crop&q=80&w=800'),
                ('Warm Throw Blanket', 'Cozy, woven throw blanket perfect for living rooms.', 1299.00, 90, 3, 'https://images.unsplash.com/photo-1580226685552-3a5fc764f697?auto=format&fit=crop&q=80&w=800'),
                
                ('Skincare Routine Kit', 'Complete daily facial kit with natural ingredients.', 2199.00, 95, 4, 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800'),
                ('Vitamin C Face Serum', 'Brightening and anti-aging daily vitamin serum.', 899.00, 120, 4, 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'),
                ('Luxury Perfume Extract', 'Signature premium essence with a delicate fragrance.', 4599.00, 40, 4, 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800'),
                ('Charcoal Face Mask', 'Deep cleansing mask formulated to clear pores and purify.', 499.00, 150, 4, 'https://images.unsplash.com/photo-1596756611294-f2524a87c12f?auto=format&fit=crop&q=80&w=800'),
                ('Natural Soap Bars', 'Handmade artisanal soap bars infused with botanical oils.', 299.00, 200, 4, 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&q=80&w=800')
            `);
            console.log('Products seeded.');
        }

        connection.release();
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

module.exports = initDB;
