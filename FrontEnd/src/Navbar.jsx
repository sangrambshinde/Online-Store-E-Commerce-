// src/Navbar.js
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
        fetchCartCount();
    }, []);

    const fetchCartCount = async () => {
        try {
            const userId = getUserId();
            if (userId) {
                const response = await axios.get(`http://localhost:8080/api/cart/${userId}`);
                const items = response.data;
                const total = items.reduce((sum, item) => sum + item.quantity, 0);
                setCartCount(total);
            }
        } catch (error) {
            console.error("Error fetching cart count:", error);
            // Fallback to localStorage
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            const total = cart.reduce((sum, item) => sum + item.quantity, 0);
            setCartCount(total);
        }
    };

    const getUserId = () => {
        try {
            const userData = localStorage.getItem('user');
            if (userData) {
                return JSON.parse(userData).id || 1;
            }
            return 1; // Default user ID
        } catch {
            return 1;
        }
    };

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            navigate('/');
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
            <div className="container">
                <Link className="navbar-brand" to="/home">
                    <span className="fs-4">🛍️</span> Online Store
                </Link>
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link" to="/home">
                                <i className="bi bi-house"></i> Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/orders">
                                <i className="bi bi-box"></i> My Orders
                            </Link>
                        </li>
                        <li className="nav-item">
                            <button 
                                className="nav-link btn btn-link position-relative"
                                onClick={() => navigate('/cart')}
                            >
                                🛒 Cart
                                {cartCount > 0 && (
                                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </li>
                        {user && (
                            <li className="nav-item dropdown">
                                <button 
                                    className="nav-link dropdown-toggle btn btn-link"
                                    id="navbarDropdown"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    👤 {user.username || 'User'}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                                    <li>
                                        <span className="dropdown-item-text">
                                            <small className="text-muted d-block">{user.email}</small>
                                        </span>
                                    </li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li>
                                        <button 
                                            className="dropdown-item text-danger"
                                            onClick={handleLogout}
                                        >
                                            🚪 Logout
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;