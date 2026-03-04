import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/api';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Cart = () => {
    const { user, updateCartCount } = useContext(AuthContext);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }
        fetchCart();
    }, [user]);

    const fetchCart = async () => {
        try {
            const res = await API.get('/cart');
            setCartItems(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const updateQuantity = async (id, quantity) => {
        if (quantity < 1) return;
        try {
            await API.put(`/cart/${id}`, { quantity });
            fetchCart();
        } catch (err) { toast.error('Failed to update quantity'); }
    };

    const removeItem = async (id) => {
        try {
            await API.delete(`/cart/${id}`);
            fetchCart();
            toast.success('Item removed');
            if (updateCartCount) updateCartCount();
        } catch (err) { toast.error('Failed to remove item'); }
    };

    const handleCheckout = async () => {
        try {
            const total = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
            await API.post('/orders/checkout', { total_amount: total, payment_method: 'AMAZON PAY' });
            toast.success('Order placed successfully! Redirecting to orders...', { theme: 'dark' });
            navigate('/account/orders');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Checkout failed', { theme: 'colored' });
        }
    };

    if (loading) return <div className="container py-5 text-center"><div className="spinner-border text-primary"></div></div>;

    if (!user) return (
        <div className="container py-5 text-center">
            <i className="bi bi-cart-x display-1 text-muted opacity-25 mb-4"></i>
            <h2 className="fw-bold mb-3">Please Login</h2>
            <p className="text-muted mb-4">You need to be logged in to view your cart items.</p>
            <Link to="/login" className="btn btn-primary px-5 py-3 rounded-pill fw-bold">Login to your account</Link>
        </div>
    );

    if (cartItems.length === 0) return (
        <div className="container py-5 text-center">
            <i className="bi bi-cart-dash display-1 text-muted opacity-25 mb-4 d-block"></i>
            <h2 className="fw-bold mb-3">Your Cart Is Empty</h2>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>Start browsing our collection to add items to your cart and experience a world of fashion and technology.</p>
            <Link to="/products" className="btn btn-primary px-5 py-3 rounded-pill fw-bold">Start Shopping <i className="bi bi-arrow-right ms-2"></i></Link>
        </div>
    );

    const subtotal = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 15;
    const total = subtotal + shipping;

    return (
        <div className="cart-page py-5 bg-white shadow-sm flex-grow-1">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-8">
                        <div className="d-flex justify-content-between align-items-center mb-5">
                            <h2 className="fw-bold display-6 mb-0 font-serif">Shopping Bag</h2>
                            <span className="badge bg-light text-primary rounded-pill px-3 py-2 fw-bold">{cartItems.length} ITEMS</span>
                        </div>

                        <div className="cart-items">
                            {cartItems.map((item, index) => (
                                <motion.div
                                    key={item.cart_id}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="cart-item-row p-4 mb-4 rounded-4 border bg-light d-flex align-items-center justify-content-between flex-wrap shadow-sm transition-all hover-shadow"
                                >
                                    <div className="d-flex align-items-center" style={{ gap: '2rem', flex: '1' }}>
                                        <div className="cart-item-img rounded-3 overflow-hidden" style={{ width: '80px', height: '80px', aspectRatio: '1/1' }}>
                                            <img src={item.image_url || 'https://via.placeholder.com/200'} className="w-100 h-100 object-fit-cover" alt={item.name} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1 fs-6">{item.name}</h6>
                                            <span className="text-muted small fw-bold text-uppercase d-block mb-2">Ref: {item.id}</span>
                                            <span className="fw-bold text-primary fs-5">₹{item.price}</span>
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center mt-3 mt-md-0" style={{ gap: '3rem' }}>
                                        <div className="quantity-controls d-flex align-items-center bg-white border rounded-pill p-1 shadow-sm">
                                            <button className="btn btn-sm btn-light rounded-circle px-2" onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}><i className="bi bi-dash"></i></button>
                                            <span className="mx-3 fw-bold small">{item.quantity}</span>
                                            <button className="btn btn-sm btn-light rounded-circle px-2" onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}><i className="bi bi-plus"></i></button>
                                        </div>
                                        <div className="text-end" style={{ minWidth: '100px' }}>
                                            <h6 className="fw-bold mb-0">₹{(parseFloat(item.price) * item.quantity).toFixed(2)}</h6>
                                        </div>
                                        <button className="btn btn-icon btn-white bg-white shadow-sm rounded-circle text-danger border p-2" onClick={() => removeItem(item.cart_id)}>
                                            <i className="bi bi-trash fs-5"></i>
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-5 text-center text-md-start">
                            <Link to="/products" className="btn btn-outline-dark px-4 py-2 rounded-pill fw-bold">
                                <i className="bi bi-arrow-left me-2"></i> Continue Shopping
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="order-summary-card p-5 rounded-5 shadow border bg-dark text-white sticky-top"
                            style={{ top: '120px' }}
                        >
                            <h3 className="fw-bold mb-5 font-serif text-white display-6">Summary</h3>

                            <div className="d-flex flex-column" style={{ gap: '1.5rem' }}>
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-muted opacity-75 fw-bold uppercase small tracking-wider">Subtotal</span>
                                    <span className="fw-bold fs-5">₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="text-muted opacity-75 fw-bold uppercase small tracking-wider">Shipping</span>
                                    <span className="fw-bold fs-6">{shipping === 0 ? <span className="text-success fw-bold">FREE</span> : `₹${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-center pt-3 border-top border-white border-opacity-25 mt-3">
                                    <span className="fw-bold uppercase tracking-wider h6 mb-0">Total</span>
                                    <span className="fw-bold fs-3 text-primary">₹{total.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="mt-5">
                                <h6 className="fw-bold text-uppercase small tracking-wider mb-4 opacity-75">Pay With</h6>
                                <div className="p-4 rounded-4 bg-white bg-opacity-10 border border-white border-opacity-10 mb-5 d-flex align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                        <img src="https://logodix.com/logo/1169641.png" alt="Amazon Pay Logo" height="25" />
                                        <span className="ms-3 fw-bold small">AMAZON PAY</span>
                                    </div>
                                    <i className="bi bi-check-circle-fill text-primary ripple-effect"></i>
                                </div>
                                <button className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg mt-2" onClick={handleCheckout}>
                                    PROCESS ORDER <i className="bi bi-shield-check ms-2"></i>
                                </button>
                                <p className="text-center mt-4 small text-muted opacity-75 mb-0 fw-bold">Secure Stripe & Amazon integration</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
