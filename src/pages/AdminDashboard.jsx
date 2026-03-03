import { useState, useEffect } from 'react';
import { NavLink, Route, Routes, Link } from 'react-router-dom';
import API from '../api/api';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard-page bg-light min-vh-100 py-5">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-3">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white p-5 rounded-5 shadow-sm border sticky-top"
                            style={{ top: '120px' }}
                        >
                            <h4 className="fw-bold mb-5 font-serif text-dark display-6">Admin Panel</h4>
                            <div className="nav flex-column nav-pills" style={{ gap: '1.25rem' }}>
                                <NavLink to="/admin/dashboard" className="nav-link text-uppercase tracking-wider small fw-bold px-4 py-3 rounded-pill" end>
                                    <i className="bi bi-speedometer2 me-3 fs-5"></i> Dashboard
                                </NavLink>
                                <NavLink to="/admin/products" className="nav-link text-uppercase tracking-wider small fw-bold px-4 py-3 rounded-pill">
                                    <i className="bi bi-box-seam me-3 fs-5"></i> Products
                                </NavLink>
                                <NavLink to="/admin/orders" className="nav-link text-uppercase tracking-wider small fw-bold px-4 py-3 rounded-pill">
                                    <i className="bi bi-truck me-3 fs-5"></i> Orders
                                </NavLink>
                                <hr className="my-4 border-light opacity-50" />
                                <Link to="/" className="nav-link text-uppercase tracking-wider small fw-bold px-4 py-3 rounded-pill text-muted">
                                    <i className="bi bi-arrow-left-circle me-3 fs-5"></i> Back to Shop
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    <div className="col-lg-9">
                        <Routes>
                            <Route path="/" element={<SummaryStats />} />
                            <Route path="/dashboard" element={<SummaryStats />} />
                            <Route path="/products" element={<ProductManager />} />
                            <Route path="/orders" element={<OrderManager />} />
                        </Routes>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SummaryStats = () => {
    const stats = [
        { label: 'Total Revenue', value: '₹12,45,000', icon: 'bi-currency-rupee', color: 'primary' },
        { label: 'Active Orders', value: '45', icon: 'bi-cart-check', color: 'success' },
        { label: 'Products', value: '128', icon: 'bi-bag', color: 'warning' },
        { label: 'Total Users', value: '1,200', icon: 'bi-people', color: 'info' }
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="fw-bold display-6 mb-5 font-serif text-dark">Welcome Back, Manager</h2>
            <div className="row g-4 mb-5">
                {stats.map((s, i) => (
                    <div key={i} className="col-md-6 col-xl-3">
                        <div className={`bg-white p-4 rounded-4 shadow-sm border-start border-5 border-${s.color} h-100 shadow-sm d-flex flex-column justify-content-between`}>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <span className="text-muted small fw-bold text-uppercase tracking-wider">{s.label}</span>
                                <i className={`bi ${s.icon} fs-4 text-${s.color}`}></i>
                            </div>
                            <h3 className="fw-bold mb-0">{s.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white p-5 rounded-5 shadow-sm border d-flex align-items-center justify-content-center" style={{ minHeight: '300px' }}>
                <div className="text-center">
                    <i className="bi bi-bar-chart display-1 text-muted opacity-25 mb-4 d-block"></i>
                    <h4 className="fw-bold mb-2">Analytics Overview</h4>
                    <p className="text-muted mb-0">Monthly sales performance data will appear here.</p>
                </div>
            </div>
        </motion.div>
    );
};

const ProductManager = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', price: '', stock: '', category_id: '', image_url: '' });

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        const res = await API.get('/products');
        setProducts(res.data);
    };

    const fetchCategories = async () => {
        const res = await API.get('/products/categories');
        setCategories(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await API.put(`/products/${editing}`, formData);
                toast.success('Product updated');
            } else {
                await API.post('/products', formData);
                toast.success('Product added');
            }
            setFormData({ name: '', description: '', price: '', stock: '', category_id: '', image_url: '' });
            setEditing(null);
            fetchProducts();
        } catch (err) { toast.error('Operation failed'); }
    };

    const handleEdit = (p) => {
        setEditing(p.id);
        setFormData({ name: p.name, description: p.description, price: p.price, stock: p.stock, category_id: p.category_id, image_url: p.image_url });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await API.delete(`/products/${id}`);
                toast.success('Product deleted');
                fetchProducts();
            } catch (err) { toast.error('Failed to delete'); }
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="d-flex justify-content-between align-items-center mb-5">
                <h2 className="fw-bold display-6 mb-0 font-serif text-dark">Product Management</h2>
            </div>

            <div className="bg-white p-5 rounded-5 shadow-sm border mb-5 shadow-sm transition-all hover-shadow">
                <h5 className="fw-bold mb-4 uppercase small tracking-wider text-primary">{editing ? 'Edit Existing Product' : 'Add New Premium Product'}</h5>
                <form onSubmit={handleSubmit} className="row g-4">
                    <div className="col-md-6"><input type="text" className="form-control border shadow-none py-3" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required /></div>
                    <div className="col-md-3"><input type="number" className="form-control border shadow-none py-3" placeholder="Price (₹)" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required /></div>
                    <div className="col-md-3"><input type="number" className="form-control border shadow-none py-3" placeholder="Stock Quantity" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} required /></div>
                    <div className="col-md-6">
                        <select className="form-select border shadow-none py-3" value={formData.category_id} onChange={(e) => setFormData({ ...formData, category_id: e.target.value })} required>
                            <option value="">Select Category</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div className="col-md-6"><input type="text" className="form-control border shadow-none py-3" placeholder="Image URL" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} /></div>
                    <div className="col-12"><textarea className="form-control border shadow-none py-3" rows="3" placeholder="Product Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea></div>
                    <div className="col-12 text-end">
                        {editing && <button type="button" className="btn btn-outline-dark me-3 rounded-pill px-4" onClick={() => { setEditing(null); setFormData({ name: '', description: '', price: '', stock: '', category_id: '', image_url: '' }) }}>Cancel</button>}
                        <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold shadow-sm">{editing ? 'Update Changes' : 'Publish Product'}</button>
                    </div>
                </form>
            </div>

            <div className="bg-white p-4 rounded-5 shadow-sm border">
                <div className="table-responsive">
                    <table className="table table-hover align-middle border-0 mb-0">
                        <thead className="bg-light border-0">
                            <tr className="border-0">
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Product Info</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Category</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Price</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Inventory</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {products.map((p, i) => (
                                    <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-top">
                                        <td className="py-4 px-4">
                                            <div className="d-flex align-items-center">
                                                <img src={p.image_url || 'https://via.placeholder.com/50'} className="rounded shadow-sm me-3" width="50" height="50" style={{ objectFit: 'cover' }} alt={p.name} />
                                                <h6 className="fw-bold mb-0 small">{p.name}</h6>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 small fw-bold text-muted uppercase">{p.category_name}</td>
                                        <td className="py-4 px-4 fw-bold text-primary">₹{p.price}</td>
                                        <td className="py-4 px-4">
                                            <span className={`badge rounded-pill fw-bold ${p.stock > 10 ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'} px-3 py-2 `}>
                                                {p.stock} units
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-end">
                                            <button className="btn btn-icon btn-white bg-white shadow-sm rounded-circle me-2 border py-2 px-3" onClick={() => handleEdit(p)} title="Edit Product"><i className="bi bi-pencil-square text-primary"></i></button>
                                            <button className="btn btn-icon btn-white bg-white shadow-sm rounded-circle border py-2 px-3" onClick={() => handleDelete(p.id)} title="Delete Product"><i className="bi bi-trash3 text-danger"></i></button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

const OrderManager = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await API.get('/orders/all');
            setOrders(res.data);
        } catch (err) { console.error(err); }
    };

    const updateStatus = async (id, status) => {
        try {
            await API.put(`/orders/${id}/status`, { status });
            toast.success(`Order #${id} marked as ${status}`);
            fetchOrders();
        } catch (err) { toast.error('Failed to update status'); }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="fw-bold display-6 mb-5 font-serif text-dark">Order Management</h2>
            <div className="bg-white p-4 rounded-5 shadow-sm border">
                <div className="table-responsive">
                    <table className="table table-hover align-middle border-0">
                        <thead className="bg-light border-0">
                            <tr>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Order ID</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Customer</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Total Amount</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Payment</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0">Status</th>
                                <th className="py-4 px-4 fw-bold text-uppercase small text-muted border-0 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(o => (
                                <tr key={o.id} className="border-top">
                                    <td className="py-4 px-4 fw-bold">#{o.id}</td>
                                    <td className="py-4 px-4">
                                        <div className="fw-bold small">{o.user_name}</div>
                                        <div className="text-muted small" style={{ fontSize: '10px' }}>{new Date(o.created_at).toLocaleString()}</div>
                                    </td>
                                    <td className="py-4 px-4 fw-bold text-primary">₹{o.total_amount}</td>
                                    <td className="py-4 px-4"><span className={`badge rounded-pill fw-bold ${o.payment_status === 'paid' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'} px-3 py-2 `}>{o.payment_status.toUpperCase()}</span></td>
                                    <td className="py-4 px-4 "><span className="badge rounded-pill bg-dark bg-opacity-10 text-dark fw-bold px-3 py-2 text-uppercase small">{o.status}</span></td>
                                    <td className="py-4 px-4 text-end">
                                        <div className="dropdown">
                                            <button className="btn btn-outline-dark btn-sm rounded-pill px-4 fw-bold dropdown-toggle shadow-sm transition-all" type="button" data-bs-toggle="dropdown">
                                                UPDATE STATUS
                                            </button>
                                            <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-2 mt-2">
                                                <li><button className="dropdown-item rounded fw-bold small py-2" onClick={() => updateStatus(o.id, 'processing')}>Processing</button></li>
                                                <li><button className="dropdown-item rounded fw-bold small py-2" onClick={() => updateStatus(o.id, 'shipped')}>Shipped</button></li>
                                                <li><button className="dropdown-item rounded fw-bold small py-2" onClick={() => updateStatus(o.id, 'delivered')}>Delivered</button></li>
                                                <li><button className="dropdown-item rounded fw-bold small py-2 text-danger" onClick={() => updateStatus(o.id, 'cancelled')}>Cancelled</button></li>
                                            </ul>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
};

export default AdminDashboard;
