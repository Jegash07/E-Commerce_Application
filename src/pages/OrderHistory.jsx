import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [orderDetails, setOrderDetails] = useState([]);

    useEffect(() => {
        if (!user) return;
        fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            const res = await API.get('/orders/history');
            setOrders(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const fetchOrderDetails = async (id) => {
        try {
            const res = await API.get(`/orders/${id}/details`);
            setOrderDetails(res.data);
            setSelectedOrder(id);
        } catch (err) { console.error(err); }
    };

    if (loading) return <div className="container py-5 text-center"><div className="spinner-border text-primary"></div></div>;

    if (orders.length === 0) return (
        <div className="container py-5 text-center">
            <i className="bi bi-journal-x display-1 text-muted opacity-25 mb-4 d-block"></i>
            <h2 className="fw-bold mb-3">No Orders Yet</h2>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '400px' }}>You haven't placed any orders with us yet. Start shopping to find your next favorite piece.</p>
            <Link to="/products" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm">Shop Now <i className="bi bi-arrow-right ms-2"></i></Link>
        </div>
    );

    return (
        <div className="order-history-page py-5 bg-white shadow-sm flex-grow-1">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="text-primary fw-bold text-uppercase small tracking-wider mb-2 d-block">My Account</span>
                    <h1 className="fw-bold display-5 mb-0 font-serif">Purchase History</h1>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="table-responsive bg-light p-4 rounded-5 border shadow-sm">
                            <table className="table table-hover align-middle border-0">
                                <thead className="bg-white border-0">
                                    <tr className="border-0">
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Order ID</th>
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Date</th>
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Amount</th>
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Payment</th>
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Status</th>
                                        <th className="py-4 px-4 fw-bold uppercase small tracking-wider text-muted border-0">Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {orders.map((order, index) => (
                                            <motion.tr
                                                key={order.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                className="border-top"
                                            >
                                                <td className="py-4 px-4 fw-bold">#{order.id}</td>
                                                <td className="py-4 px-4 text-muted small">{new Date(order.created_at).toLocaleDateString()}</td>
                                                <td className="py-4 px-4 fw-bold text-primary">₹{order.total_amount}</td>
                                                <td className="py-4 px-4 text-dark small">
                                                    <span className={`badge ${order.payment_status === 'paid' ? 'bg-success bg-opacity-10 text-success' : 'bg-danger bg-opacity-10 text-danger'} rounded-pill px-3 py-2 fw-bold`}>
                                                        {order.payment_status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-dark small">
                                                    <span className="badge bg-dark bg-opacity-10 text-dark rounded-pill px-3 py-2 fw-bold">
                                                        {order.status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4">
                                                    <button
                                                        className="btn btn-white btn-sm px-3 rounded-pill fw-bold border shadow-sm"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#orderDetailsModal"
                                                        onClick={() => fetchOrderDetails(order.id)}
                                                    >
                                                        VIEW ITEMS
                                                    </button>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal for Order Details */}
            <div className="modal fade" id="orderDetailsModal" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content rounded-5 border-0 shadow-lg p-3">
                        <div className="modal-header border-0 pb-0">
                            <h5 className="modal-title fw-bold fs-4 font-serif">Order Details #{selectedOrder}</h5>
                            <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body py-4">
                            {orderDetails.length > 0 ? (
                                <div className="list-group list-group-flush" style={{ gap: '1.5rem' }}>
                                    {orderDetails.map(item => (
                                        <div key={item.id} className="list-group-item bg-light border-0 rounded-4 p-3 d-flex align-items-center justify-content-between">
                                            <div className="d-flex align-items-center" style={{ gap: '1.5rem' }}>
                                                <img src={item.image_url || 'https://via.placeholder.com/100'} className="rounded-3 shadow-sm" height="60" width="60" style={{ objectFit: 'cover' }} alt={item.name} />
                                                <div>
                                                    <h6 className="fw-bold mb-1 fs-6">{item.name}</h6>
                                                    <p className="text-muted small mb-0 fw-bold">Qty: {item.quantity} x ₹{item.price}</p>
                                                </div>
                                            </div>
                                            <h6 className="fw-bold text-primary mb-0 fs-5">₹{(item.quantity * item.price).toFixed(2)}</h6>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-5"><div className="spinner-border text-primary spinner-border-sm me-2"></div> Loading...</div>
                            )}
                        </div>
                        <div className="modal-footer border-0 pt-0">
                            <button type="button" className="btn btn-dark px-4 rounded-pill fw-bold" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderHistory;
