import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/api';
import { motion } from 'framer-motion';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/signup', formData);
            toast.success('Registration successful! Please login.', { theme: 'colored' });
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Registration failed', { theme: 'colored' });
        }
    };

    return (
        <div className="signup-page py-5 bg-white shadow-sm flex-grow-1 d-flex align-items-center" style={{ minHeight: '80vh' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-light p-5 rounded-4 shadow-sm border"
                        >
                            <div className="text-center mb-5">
                                <h1 className="fw-bold display-5 mb-2 font-serif text-primary">Join Us</h1>
                                <p className="text-muted small fw-bold">CREATE YOUR ACCOUNT AND START SHOPPING</p>
                            </div>

                            <form onSubmit={handleSubmit} className="d-flex flex-column" style={{ gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label className="fw-bold small mb-2 text-uppercase tracking-wider">Full Name</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white border-0 ps-3 pe-0"><i className="bi bi-person text-muted small"></i></span>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="form-control border-0 py-3 px-3 shadow-none fw-bold"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="fw-bold small mb-2 text-uppercase tracking-wider">Email Address</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white border-0 ps-3 pe-0"><i className="bi bi-envelope text-muted small"></i></span>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="form-control border-0 py-3 px-3 shadow-none fw-bold"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="fw-bold small mb-2 text-uppercase tracking-wider">Password</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white border-0 ps-3 pe-0"><i className="bi bi-lock text-muted small"></i></span>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            className="form-control border-0 py-3 px-3 shadow-none fw-bold"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="fw-bold small mb-2 text-uppercase tracking-wider">Join As</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white border-0 ps-3 pe-0"><i className="bi bi-person-badge text-muted small"></i></span>
                                        <select
                                            className="form-select border-0 py-3 px-3 shadow-none fw-bold"
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                        >
                                            <option value="user">Shopping User</option>
                                            <option value="admin">Store Manager (Admin)</option>
                                        </select>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary py-3 rounded-pill fw-bold mt-2 shadow-sm">
                                    Sign Up <i className="bi bi-person-plus ms-2"></i>
                                </button>

                                <div className="text-center mt-4">
                                    <p className="text-muted small fw-bold mb-0">
                                        Already have an account? <Link to="/login" className="text-primary text-decoration-none">Sign in here</Link>
                                    </p>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
