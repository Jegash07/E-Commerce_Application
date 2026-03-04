import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { user, updateCartCount } = useContext(AuthContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await API.get(`/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error(err);
                toast.error('Failed to load product details');
            }
            finally { setLoading(false); }
        };
        fetchProduct();
    }, [id]);

    const addToCart = async () => {
        if (!user) return toast.info('Please login to add items to cart');
        try {
            await API.post('/cart', { product_id: product.id, quantity });
            toast.success('Added to cart!');
            if (updateCartCount) updateCartCount();
        } catch (err) { toast.error('Failed to add to cart'); }
    };

    const addToWishlist = async () => {
        if (!user) return toast.info('Please login to use wishlist');
        try {
            await API.post('/wishlist', { product_id: product.id });
            toast.success('Added to wishlist!');
        } catch (err) { toast.error('Failed to add to wishlist'); }
    };

    if (loading) return <div className="container py-5 text-center"><div className="spinner-border text-primary"></div></div>;
    if (!product) return <div className="container py-5 text-center"><h3>Product not found</h3></div>;

    return (
        <div className="product-detail-page py-5">
            <div className="container">
                <nav aria-label="breadcrumb" className="mb-5">
                    <ol className="breadcrumb small fw-bold text-uppercase tracking-wider">
                        <li className="breadcrumb-item"><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
                        <li className="breadcrumb-item"><Link to="/products" className="text-muted text-decoration-none">Products</Link></li>
                        <li className="breadcrumb-item active text-primary" aria-current="page">{product.name}</li>
                    </ol>
                </nav>

                <div className="row g-5">
                    <div className="col-lg-6">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="product-image-container rounded-5 overflow-hidden shadow-lg"
                        >
                            <img src={product.image_url || 'https://via.placeholder.com/800'} className="img-fluid w-100 h-100 object-fit-cover" alt={product.name} />
                        </motion.div>
                    </div>

                    <div className="col-lg-6">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="product-info h-100 d-flex flex-column"
                        >
                            <div className="mb-4">
                                <span className="badge bg-primary rounded-pill px-3 py-2 mb-3 small fw-bold text-uppercase">{product.category_name}</span>
                                <h1 className="fw-bold display-5 mb-3 font-serif">{product.name}</h1>
                                <div className="d-flex align-items-center mb-3">
                                    <div className="text-warning me-3">
                                        <i className="bi bi-star-fill me-1"></i>
                                        <i className="bi bi-star-fill me-1"></i>
                                        <i className="bi bi-star-fill me-1"></i>
                                        <i className="bi bi-star-fill me-1"></i>
                                        <i className="bi bi-star-half"></i>
                                    </div>
                                    <span className="text-muted small fw-bold">(128 Reviews)</span>
                                </div>
                                <h2 className="fw-bold text-primary display-6 mb-4">₹{product.price}</h2>
                                <p className="text-muted fs-5" style={{ lineHeight: '1.8' }}>{product.description || 'Experience the perfect blend of style and quality with our premium collection. This product is designed for those who value excellence and durability.'}</p>
                            </div>

                            <div className="mb-5">
                                <h6 className="fw-bold text-uppercase small tracking-wider mb-3">Availability</h6>
                                <div className="d-flex align-items-center">
                                    {product.stock > 0 ? (
                                        <span className="text-success fw-bold d-flex align-items-center">
                                            <i className="bi bi-check-circle-fill me-2"></i> In Stock ({product.stock} units)
                                        </span>
                                    ) : (
                                        <span className="text-danger fw-bold d-flex align-items-center">
                                            <i className="bi bi-x-circle-fill me-2"></i> Out of Stock
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="actions mt-auto">
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <div className="input-group input-group-lg border rounded-4 overflow-hidden">
                                            <button className="btn bg-white border-0 shadow-none px-3" onClick={() => setQuantity(q => Math.max(1, q - 1))}><i className="bi bi-dash"></i></button>
                                            <input type="number" className="form-control border-0 text-center fw-bold shadow-none" value={quantity} readOnly />
                                            <button className="btn bg-white border-0 shadow-none px-3" onClick={() => setQuantity(q => q + 1)}><i className="bi bi-plus"></i></button>
                                        </div>
                                    </div>
                                    <div className="col-md-8">
                                        <button
                                            className="btn btn-primary btn-lg w-100 rounded-4 py-3 fw-bold shadow h-100"
                                            disabled={product.stock === 0}
                                            onClick={addToCart}
                                        >
                                            <i className="bi bi-bag-plus me-2"></i> ADD TO CART
                                        </button>
                                    </div>
                                    <div className="col-12 mt-3">
                                        <button className="btn btn-outline-dark btn-lg w-100 rounded-4 py-3 fw-bold border-2" onClick={addToWishlist}>
                                            <i className="bi bi-heart-fill me-2 text-danger"></i> ADD TO WISHLIST
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="delivery-info mt-5 p-4 bg-light rounded-4 shadow-sm">
                                <div className="row g-4">
                                    <div className="col-6">
                                        <div className="d-flex align-items-start">
                                            <i className="bi bi-truck fs-3 text-primary me-3"></i>
                                            <div>
                                                <h6 className="fw-bold mb-1 small">Free Delivery</h6>
                                                <p className="text-muted small mb-0">For all orders over ₹1000</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="d-flex align-items-start">
                                            <i className="bi bi-arrow-return-left fs-3 text-primary me-3"></i>
                                            <div>
                                                <h6 className="fw-bold mb-1 small">30 Days Returns</h6>
                                                <p className="text-muted small mb-0">Hassle free returns policy</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
