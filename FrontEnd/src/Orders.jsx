// src/components/Orders.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const userData = localStorage.getItem('user');
            const userId = userData ? JSON.parse(userData).id : 1;

            // Try to fetch from backend
            try {
                const response = await axios.get(`http://localhost:8080/api/orders/${userId}`);
                const ordersData = response.data;
                if (ordersData && ordersData.length > 0) {
                    setOrders(ordersData);
                } else {
                    // If backend has no orders, check localStorage
                    loadOrdersFromLocalStorage();
                }
            } catch (error) {
                console.log("Backend not available, loading orders from localStorage");
                loadOrdersFromLocalStorage();
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
            loadOrdersFromLocalStorage();
        } finally {
            setLoading(false);
        }
    };

    const loadOrdersFromLocalStorage = () => {
        try {
            const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            if (savedOrders.length > 0) {
                // Sort orders by date (newest first)
                const sortedOrders = savedOrders.sort((a, b) => 
                    new Date(b.orderDate) - new Date(a.orderDate)
                );
                setOrders(sortedOrders);
            } else {
                // If no orders in localStorage, show demo orders
                const demoOrders = getDemoOrders();
                setOrders(demoOrders);
                // Save demo orders to localStorage
                localStorage.setItem('orders', JSON.stringify(demoOrders));
            }
        } catch (error) {
            console.error("Error loading orders from localStorage:", error);
            setOrders(getDemoOrders());
        }
    };

    const getDemoOrders = () => {
        return [
            {
                id: 101,
                username: 'demo',
                items: [
                    { productName: 'Laptop', quantity: 1, price: 50000 }
                ],
                totalAmount: 50000,
                status: 'Delivered',
                orderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                id: 102,
                username: 'demo',
                items: [
                    { productName: 'Wireless Headphones', quantity: 2, price: 2999 }
                ],
                totalAmount: 5998,
                status: 'Shipped',
                orderDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            'Pending': 'bg-warning',
            'Shipped': 'bg-info',
            'Delivered': 'bg-success',
            'Cancelled': 'bg-danger',
            'Processing': 'bg-primary'
        };
        return statusMap[status] || 'bg-secondary';
    };

    const getStatusIcon = (status) => {
        const iconMap = {
            'Pending': '⏳',
            'Shipped': '🚚',
            'Delivered': '✅',
            'Cancelled': '❌',
            'Processing': '🔄'
        };
        return iconMap[status] || '📦';
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return dateString;
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading orders...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2>📦 My Orders</h2>
                    <button 
                        className="btn btn-outline-primary btn-sm"
                        onClick={fetchOrders}
                    >
                        🔄 Refresh
                    </button>
                </div>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {orders.length === 0 ? (
                    <div className="text-center py-5">
                        <h4>No orders yet</h4>
                        <p className="text-muted">Start shopping to place your first order!</p>
                        <button className="btn btn-primary" onClick={() => navigate('/home')}>
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="row">
                        {orders.map(order => (
                            <div className="col-12 mb-4" key={order.id}>
                                <div className="card shadow-sm">
                                    <div className="card-header d-flex justify-content-between align-items-center bg-light">
                                        <div>
                                            <strong>Order #{order.id}</strong>
                                            <span className="ms-3 text-muted small">
                                                {formatDate(order.orderDate)}
                                            </span>
                                        </div>
                                        <div>
                                            <span className={`badge ${getStatusBadge(order.status)} fs-6 me-2`}>
                                                {getStatusIcon(order.status)} {order.status || 'Pending'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <div className="row">
                                            <div className="col-md-8">
                                                <h6>Items:</h6>
                                                <ul className="list-unstyled">
                                                    {order.items && order.items.length > 0 ? (
                                                        order.items.map((item, index) => (
                                                            <li key={index} className="py-2 border-bottom">
                                                                <div className="d-flex justify-content-between align-items-center">
                                                                    <div>
                                                                        <span className="fw-bold">{item.productName || item.name || 'Product'}</span>
                                                                        <span className="text-muted ms-2">× {item.quantity || 1}</span>
                                                                    </div>
                                                                    <span>₹{(item.price || 0) * (item.quantity || 1)}</span>
                                                                </div>
                                                            </li>
                                                        ))
                                                    ) : (
                                                        <li className="py-2">
                                                            <span className="text-muted">No items available</span>
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="bg-light p-3 rounded">
                                                    <h6>Order Summary</h6>
                                                    <hr />
                                                    <div className="d-flex justify-content-between">
                                                        <span>Total Amount:</span>
                                                        <strong className="text-success fs-5">₹{order.totalAmount || 0}</strong>
                                                    </div>
                                                    <div className="d-flex justify-content-between mt-2">
                                                        <span>Status:</span>
                                                        <span className={`badge ${getStatusBadge(order.status)}`}>
                                                            {order.status || 'Pending'}
                                                        </span>
                                                    </div>
                                                    <div className="d-flex justify-content-between mt-1">
                                                        <span className="text-muted small">Order Date:</span>
                                                        <span className="text-muted small">{formatDate(order.orderDate)}</span>
                                                    </div>
                                                    {order.username && (
                                                        <div className="d-flex justify-content-between mt-1">
                                                            <span className="text-muted small">Customer:</span>
                                                            <span className="text-muted small">{order.username}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-transparent d-flex justify-content-between">
                                        <button 
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => navigate('/home')}
                                        >
                                            Continue Shopping
                                        </button>
                                        {order.status === 'Delivered' && (
                                            <span className="text-success">
                                                ✅ Delivered successfully
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default Orders;