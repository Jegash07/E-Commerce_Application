import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <motion.div
            className="product-card card border-0 shadow-sm h-100 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -5 }}
            style={{ borderRadius: '1.25rem', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
        >
            <div className="position-relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
                <img
                    src={product.image_url || 'https://via.placeholder.com/400'}
                    className="card-img-top w-100 h-100 object-fit-cover transition-transform duration-500 hover-scale-img"
                    alt={product.name}
                />
                {product.stock === 0 && (
                    <div className="position-absolute top-0 start-0 m-3 badge bg-danger text-white rounded-pill px-3 py-2 small fw-bold">Out of Stock</div>
                )}
                {product.is_featured && (
                    <div className="position-absolute top-0 end-0 m-3 badge bg-warning text-dark rounded-pill px-3 py-2 small fw-bold shadow-sm">Popular</div>
                )}

                <div className="hover-overlay position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-10 d-flex align-items-center justify-content-center transition-all duration-300 opacity-0 pointer-events-none group-hover-opacity-100">
                    <div className="d-flex" style={{ gap: '0.75rem' }}>
                        <button className="btn btn-white btn-icon rounded-circle shadow-sm" title="Add to Wishlist">
                            <i className="bi bi-heart text-danger"></i>
                        </button>
                        <button className="btn btn-primary btn-icon rounded-circle shadow-sm" title="Add to Cart">
                            <i className="bi bi-cart-plus text-white"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-light text-primary rounded-pill small fw-bold text-uppercase" style={{ fontSize: '10px' }}>
                        {product.category_name || 'General'}
                    </span>
                    <div className="text-warning small">
                        <i className="bi bi-star-fill me-1"></i>
                        <span className="fw-bold text-dark">4.5</span>
                    </div>
                </div>
                <h5 className="card-title fw-bold mb-3 fs-6 line-clamp-1">{product.name}</h5>
                <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex flex-column">
                        <span className="text-muted text-decoration-line-through small" style={{ fontSize: '12px' }}>
                            ₹{(parseFloat(product.price) * 1.2).toFixed(2)}
                        </span>
                        <span className="fs-5 fw-bold text-primary">₹{product.price}</span>
                    </div>
                    <Link to={`/products/${product.id}`} className="btn btn-dark btn-sm rounded-pill px-3 py-2 fw-bold shadow-sm">
                        View More
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
