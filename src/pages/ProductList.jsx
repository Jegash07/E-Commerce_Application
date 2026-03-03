import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../api/api';
import ProductCard from '../Components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

const ProductList = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category') || '';

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: initialCategory,
        search: '',
        sort: 'newest'
    });

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await API.get('/products/categories');
                setCategories(res.data);
            } catch (err) {
                console.error(err);
                const msg = err.response?.data?.error || err.message || 'Unknown error';
                toast.error(`Failed to load categories: ${msg}`);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await API.get('/products', { params: filters });
                setProducts(res.data);
            } catch (err) {
                console.error(err);
                const msg = err.response?.data?.error || err.message || 'Unknown error';
                toast.error(`Failed to load products: ${msg}`);
            }
            finally { setLoading(false); }
        };
        fetchProducts();
    }, [filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="product-list-page container py-5">
            <div className="row g-4 mb-5 align-items-end">
                <div className="col-lg-4">
                    <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">Search</span>
                    <div className="input-group shadow-sm rounded-4 overflow-hidden border">
                        <span className="input-group-text bg-white border-0 ps-3 pe-0"><i className="bi bi-search text-muted"></i></span>
                        <input
                            type="text"
                            name="search"
                            className="form-control border-0 py-3 shadow-none fw-bold"
                            placeholder="Find your favorite products..."
                            value={filters.search}
                            onChange={handleFilterChange}
                        />
                    </div>
                </div>

                <div className="col-lg-3">
                    <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">Category</span>
                    <select
                        name="category"
                        className="form-select border shadow-sm py-3 px-4 rounded-4 fw-bold shadow-none"
                        value={filters.category}
                        onChange={handleFilterChange}
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div className="col-lg-3">
                    <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">Sort By</span>
                    <select
                        name="sort"
                        className="form-select border shadow-sm py-3 px-4 rounded-4 fw-bold shadow-none"
                        value={filters.sort}
                        onChange={handleFilterChange}
                    >
                        <option value="newest">Newest Arrivals</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>

                <div className="col-lg-2 text-center text-lg-end">
                    <button className="btn btn-outline-primary border-0 fw-bold pb-2" onClick={() => setFilters({ category: '', search: '', sort: 'newest' })}>
                        Clear All <i className="bi bi-x-circle ms-1"></i>
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="row g-4">
                    {Array(8).fill(0).map((_, i) => (
                        <div key={i} className="col-md-4 col-lg-3"><div className="bg-white rounded-4 shadow-sm h-100 p-5 placeholder-glow"><div className="placeholder w-100 py-5 mb-4 rounded-4"></div><div className="placeholder w-75 py-2 mb-2"></div><div className="placeholder w-50 py-2"></div></div></div>
                    ))}
                </div>
            ) : products.length > 0 ? (
                <div className="row g-4 g-lg-5">
                    <AnimatePresence>
                        {products.map(product => (
                            <div key={product.id} className="col-md-6 col-lg-4 col-xl-3">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="text-center py-5">
                    <i className="bi bi-box-seam display-1 text-muted opacity-25 mb-4 d-block"></i>
                    <h3 className="fw-bold mb-3">No products found</h3>
                    <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>Try adjusting your search or filters to find what you're looking for.</p>
                    <button className="btn btn-primary rounded-pill px-5 py-3 fw-bold" onClick={() => setFilters({ category: '', search: '', sort: 'newest' })}>Reset All Filters</button>
                </div>
            )}
        </div>
    );
};

export default ProductList;
