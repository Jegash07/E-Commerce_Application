import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/api';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import ProductCard from '../Components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

const Wishlist = () => {
    const { user } = useContext(AuthContext);
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }
        fetchWishlist();
    }, [user]);

    const fetchWishlist = async () => {
        try {
            const res = await API.get('/wishlist');
            setWishlistItems(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const removeWishlistItem = async (id) => {
        try {
            await API.delete(`/wishlist/${id}`);
            fetchWishlist();
            toast.success('Item removed from wishlist');
        } catch (err) { toast.error('Failed to remove item'); }
    };

    if (loading) return <div className="container py-5 text-center"><div className="spinner-border text-primary"></div></div>;

    if (!user) return (
        <div className="container py-5 text-center">
            <i className="bi bi-heart-half display-1 text-muted opacity-25 mb-4"></i>
            <h2 className="fw-bold mb-3">Please Login</h2>
            <p className="text-muted mb-4">Log in to your account and save your favorite products for later.</p>
            <Link to="/login" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm">Login to your account</Link>
        </div>
    );

    if (wishlistItems.length === 0) return (
        <div className="container py-5 text-center">
            <i className="bi bi-heart-break display-1 text-muted opacity-25 mb-4 d-block"></i>
            <h2 className="fw-bold mb-3">Wishlist Is Empty</h2>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>Save your favorite products to find them easily next time. No items found in your wishlist.</p>
            <Link to="/products" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm">Browse Products <i className="bi bi-arrow-right ms-2"></i></Link>
        </div>
    );

    return (
        <div className="wishlist-page py-5 flex-grow-1 bg-white shadow-sm">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">My Collection</span>
                    <h1 className="fw-bold display-5 mb-0 font-serif">Saved Favorites</h1>
                </div>

                <div className="row g-4 g-lg-5">
                    <AnimatePresence>
                        {wishlistItems.map((item, index) => (
                            <div key={item.wishlist_id} className="col-md-6 col-lg-4 col-xl-3 position-relative group">
                                <ProductCard product={item} />
                                <button
                                    className="btn btn-danger btn-icon position-absolute top-0 end-0 m-4 rounded-circle shadow-sm p-2 z-index-1"
                                    onClick={() => removeWishlistItem(item.wishlist_id)}
                                    title="Remove from wishlist"
                                >
                                    <i className="bi bi-x-lg fs-6"></i>
                                </button>
                            </div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
