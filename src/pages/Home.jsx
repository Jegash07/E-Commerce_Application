import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import API from '../api/api';
import ProductCard from '../Components/ProductCard';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Home = () => {
    const [featured, setFeatured] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    API.get('/products'),
                    API.get('/products/categories')
                ]);
                setFeatured(prodRes.data.slice(0, 8));
                setCategories(catRes.data);
            } catch (err) {
                console.error(err);
                const msg = err.response?.data?.error || err.message || 'Unknown error';
                toast.error(`Could not load products. Backend says: ${msg}`, { autoClose: 10000 });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const banners = [
        { id: 1, title: 'Summer Collection 2026', subtitle: 'Modern Trends for Every Occasion', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200' },
        { id: 2, title: 'Premium Tech Gear', subtitle: 'The Future is Here, Shop Now', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200' },
        { id: 3, title: 'Luxury Accessoriess', subtitle: 'Exquisite Pieces for Selective Souls', image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=1200' },
    ];

    return (
        <div className="home-page pb-5">
            {/* Hero Banner Section */}
            <section className="hero-section py-5 px-3">
                <div className="container">
                    <Swiper
                        spaceBetween={30}
                        centeredSlides={true}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        pagination={{ clickable: true }}
                        modules={[Autoplay, Pagination, Navigation]}
                        className="hero-swiper rounded-4 shadow-lg overflow-hidden"
                    >
                        {banners.map(banner => (
                            <SwiperSlide key={banner.id}>
                                <div className="position-relative h-100" style={{ minHeight: '500px' }}>
                                    <div
                                        className="position-absolute w-100 h-100"
                                        style={{
                                            background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${banner.image})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    ></div>
                                    <div className="position-relative h-100 d-flex flex-column justify-content-center text-white px-4 px-md-5 px-lg-6">
                                        <motion.h1
                                            initial={{ opacity: 0, x: -50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            className="display-5 display-md-3 fw-bold mb-3 font-serif"
                                        >
                                            {banner.title}
                                        </motion.h1>
                                        <motion.p
                                            initial={{ opacity: 0, x: -30 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="lead mb-4 opacity-75 fs-6 fs-md-4"
                                        >
                                            {banner.subtitle}
                                        </motion.p>
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            <Link to="/products" className="btn btn-primary d-inline-flex align-items-center" style={{ padding: '0.9rem 2.5rem', borderRadius: '5rem' }}>
                                                Shop Collection <i className="bi bi-arrow-right ms-2"></i>
                                            </Link>
                                        </motion.div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            {/* Popular Categories */}
            <section className="categories-section py-5">
                <div className="container">
                    <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-md-5 gap-3">
                        <div>
                            <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">Explore</span>
                            <h2 className="fw-bold h2 display-md-6 mb-0">Popular Categories</h2>
                        </div>
                        <Link to="/products" className="btn btn-link text-dark text-decoration-none fw-bold">View All</Link>
                    </div>

                    <div className="row g-4">
                        {loading ? (
                            Array(4).fill(0).map((_, i) => (
                                <div key={i} className="col-md-3"><div className="bg-white rounded-4 shadow-sm h-100 p-5 placeholder-glow"><div className="placeholder w-75 py-4 mb-3"></div><div className="placeholder w-50 py-2"></div></div></div>
                            ))
                        ) : (
                            categories.map(cat => (
                                <div key={cat.id} className="col-md-3">
                                    <Link to={`/products?category=${encodeURIComponent(cat.name)}`} className="text-decoration-none text-dark d-block h-100">
                                        <motion.div
                                            whileHover={{ y: -10 }}
                                            className="bg-white rounded-4 shadow-sm h-100 p-4 text-center cursor-pointer border border-transparent hover-border-primary"
                                        >
                                            <div className="bg-light rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                                                <i className="bi bi-tag-fill fs-2 text-primary"></i>
                                            </div>
                                            <h5 className="fw-bold mb-2">{cat.name}</h5>
                                            <p className="text-muted small mb-0">{cat.description?.slice(0, 50) || 'Discover premium items'}</p>
                                        </motion.div>
                                    </Link>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section py-5 bg-white shadow-sm" style={{ borderRadius: '4rem 4rem 0 0' }}>
                <div className="container py-4">
                    <div className="text-center mb-5">
                        <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">Collections</span>
                        <h2 className="fw-bold h2 display-md-6 mb-3">Featured Products</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>Curated list of our most loved and trending products for this season.</p>
                    </div>

                    <div className="row g-4 mb-5">
                        {loading ? (
                            Array(4).fill(0).map((_, i) => (
                                <div key={i} className="col-md-3"><div className="bg-light rounded-4 h-100 p-5 placeholder-glow"><div className="placeholder w-100 vh-20 mb-3"></div><div className="placeholder w-75 mb-2"></div><div className="placeholder w-50"></div></div></div>
                            ))
                        ) : (
                            featured.map(prod => (
                                <div key={prod.id} className="col-md-3">
                                    <ProductCard product={prod} />
                                </div>
                            ))
                        )}
                    </div>

                    <div className="text-center">
                        <Link to="/products" className="btn btn-outline-dark px-5 py-3 rounded-pill fw-bold text-decoration-none">
                            Browse All Products
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
