import { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
    const { user, logout, cartCount } = useContext(AuthContext);

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-3 transition-all duration-300">
            <div className="container">
                <Link className="navbar-brand fw-bold fs-3 text-primary" to="/" style={{ letterSpacing: '1px' }}>
                    <span className="text-dark">E</span>SHOP
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto text-uppercase small fw-bold gap-2 gap-lg-4 my-3 my-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/products">Shop</NavLink>
                        </li>
                        {user?.role === 'admin' && (
                            <li className="nav-item">
                                <Link className="nav-link text-danger" to="/admin/dashboard">Admin Panel</Link>
                            </li>
                        )}
                    </ul>

                    <div className="d-flex align-items-center gap-3 gap-lg-4">
                        <Link to="/wishlist" className="text-dark position-relative hover-scale">
                            <i className="bi bi-heart fs-5"></i>
                        </Link>
                        <Link to="/cart" className="text-dark position-relative hover-scale">
                            <i className="bi bi-bag fs-5"></i>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px' }}>
                                {cartCount}
                            </span>
                        </Link>

                        {user ? (
                            <div className="dropdown">
                                <button className="btn btn-link dropdown-toggle text-dark p-0 border-0 d-flex align-items-center" id="userMenu" data-bs-toggle="dropdown">
                                    <i className="bi bi-person-circle fs-4 me-1 text-primary"></i>
                                    <span className="small fw-bold d-none d-lg-inline">{user.name}</span>
                                </button>
                                <ul className="dropdown-menu dropdown-menu-lg-end shadow border-0 mt-3 p-2">
                                    <li><Link className="dropdown-item rounded py-2 small fw-bold" to="/account/orders">My Orders</Link></li>
                                    <li><Link className="dropdown-item rounded py-2 small fw-bold" to="/wishlist">Wishlist</Link></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item rounded py-2 small fw-bold text-danger" onClick={logout}>Logout</button></li>
                                </ul>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-outline-primary btn-sm px-4 rounded-pill fw-bold">Login</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
