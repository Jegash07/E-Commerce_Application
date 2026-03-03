import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-top py-5 mt-auto">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <Link className="navbar-brand fw-bold fs-3 text-primary mb-4 d-block" to="/">
                            <span className="text-dark">E</span>SHOP
                        </Link>
                        <p className="text-muted mb-4 pe-lg-5" style={{ lineHeight: '1.8' }}>
                            Discover the latest trends in fashion and technology. Premium products, secure payments, and global shipping. Your style, our passion.
                        </p>
                        <div className="d-flex" style={{ gap: '1rem' }}>
                            <a href="#" className="btn btn-primary btn-icon rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }}><i className="bi bi-facebook"></i></a>
                            <a href="#" className="btn btn-dark btn-icon rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }}><i className="bi bi-twitter-x"></i></a>
                            <a href="#" className="btn btn-danger btn-icon rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }}><i className="bi bi-instagram"></i></a>
                        </div>
                    </div>
                    <div className="col-6 col-md-3 col-lg-2">
                        <h6 className="fw-bold mb-4 text-dark uppercase small tracking-wider">Quick Links</h6>
                        <ul className="list-unstyled d-flex flex-column" style={{ gap: '0.75rem' }}>
                            <li><Link to="/" className="text-muted text-decoration-none hover-primary">Home</Link></li>
                            <li><Link to="/products" className="text-muted text-decoration-none hover-primary">Shop</Link></li>
                            <li><Link to="/cart" className="text-muted text-decoration-none hover-primary">My Cart</Link></li>
                            <li><Link to="/login" className="text-muted text-decoration-none hover-primary">Login</Link></li>
                        </ul>
                    </div>
                    <div className="col-6 col-md-3 col-lg-2">
                        <h6 className="fw-bold mb-4 text-dark uppercase small tracking-wider">Help & Support</h6>
                        <ul className="list-unstyled d-flex flex-column" style={{ gap: '0.75rem' }}>
                            <li><a href="#" className="text-muted text-decoration-none hover-primary">FAQ</a></li>
                            <li><a href="#" className="text-muted text-decoration-none hover-primary">Shipping Info</a></li>
                            <li><a href="#" className="text-muted text-decoration-none hover-primary">Returns</a></li>
                            <li><a href="#" className="text-muted text-decoration-none hover-primary">Contact Us</a></li>
                        </ul>
                    </div>
                    <div className="col-lg-4">
                        <h6 className="fw-bold mb-4 text-dark uppercase small tracking-wider">Subscribe to Newsletter</h6>
                        <p className="text-muted small mb-4">Get early access to sales and exclusive promotions straight to your inbox.</p>
                        <div className="input-group mb-3 shadow-sm rounded-pill overflow-hidden border">
                            <input type="email" className="form-control border-0 py-2 px-4 shadow-none" placeholder="Enter your email" />
                            <button className="btn btn-primary px-4 fw-bold border-0" type="button">Join</button>
                        </div>
                    </div>
                </div>
                <hr className="my-5 border-light" />
                <div className="row align-items-center">
                    <div className="col-md-6 mb-3 mb-md-0 text-center text-md-start">
                        <p className="text-muted small mb-0">&copy; 2026 E-Shop. All Rights Reserved. Created by Antigravity AI.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <img src="https://logodix.com/logo/1169641.png" height="30" className="opacity-75 grayscale" alt="Payments" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
