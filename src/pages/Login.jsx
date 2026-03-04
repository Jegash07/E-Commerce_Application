import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/api';
import { motion } from 'framer-motion';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', formData);
            login(res.data.user, res.data.token);
            toast.success('Successfully logged in!', { theme: 'colored' });
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Login failed', { theme: 'colored' });
        }
    };

    return (
        <div className="login-page py-5 bg-white shadow-sm flex-grow-1 d-flex align-items-center" style={{ minHeight: '80vh' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-light p-4 p-md-5 rounded-4 shadow-sm border"
                        >
                            <div className="text-center mb-5">
                                <h1 className="fw-bold display-5 mb-2 font-serif">Welcome Back</h1>
                                <p className="text-muted small fw-bold">CONTINUE YOUR SHOPPING JOURNEY</p>
                            </div>

                            <form onSubmit={handleSubmit} className="d-flex flex-column" style={{ gap: '1.5rem' }}>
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
                                    <div className="text-end mt-2">
                                        <a href="#" className="small text-decoration-none text-muted fw-bold">Forgot password?</a>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary py-3 rounded-pill fw-bold mt-2 shadow-sm">
                                    Sign In <i className="bi bi-arrow-right-circle ms-2"></i>
                                </button>

                                <div className="text-center mt-4">
                                    <p className="text-muted small fw-bold mb-0">
                                        Don't have an account? <Link to="/signup" className="text-primary text-decoration-none">Sign up for free</Link>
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

export default Login;
