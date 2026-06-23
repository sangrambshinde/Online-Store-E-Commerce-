// src/components/Cart.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState("");
    const [processing, setProcessing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        setLoading(true);
        try {
            const userData = localStorage.getItem('user');
            const userId = userData ? JSON.parse(userData).id : 1;

            // Try to fetch from backend
            try {
                const response = await axios.get(`http://localhost:8080/api/cart/${userId}`);
                const items = response.data;
                // If items have product object, map them
                const mappedItems = items.map(item => ({
                    id: item.productId || item.id,
                    name: item.product?.name || item.name || 'Product',
                    price: item.product?.price || item.price || 0,
                    imageUrl: item.product?.imageUrl || item.imageUrl || 'https://via.placeholder.com/50',
                    quantity: item.quantity || 1,
                    category: item.product?.category || item.category || 'General'
                }));
                setCartItems(mappedItems);
                calculateTotal(mappedItems);
            } catch (error) {
                console.log("Backend not available, using localStorage");
                // Fallback to localStorage
                const items = JSON.parse(localStorage.getItem('cart') || '[]');
                setCartItems(items);
                calculateTotal(items);
            }
        } catch (error) {
            console.error("Error fetching cart:", error);
            setError("Failed to load cart");
        } finally {
            setLoading(false);
        }
    };

    const calculateTotal = (items) => {
        const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        setTotal(totalAmount);
    };

    const handleRemove = async (productId) => {
        try {
            const userData = localStorage.getItem('user');
            const userId = userData ? JSON.parse(userData).id : 1;

            // Try to remove from backend
            try {
                await axios.delete(`http://localhost:8080/api/cart/remove/${userId}/${productId}`);
            } catch (error) {
                console.log("Backend not available, removing from localStorage");
            }

            // Remove from localStorage
            const updatedCart = cartItems.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
            setCartItems(updatedCart);
            calculateTotal(updatedCart);
        } catch (error) {
            console.error("Error removing from cart:", error);
            setError("Failed to remove item");
        }
    };

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity < 1) {
            handleRemove(productId);
            return;
        }

        const updatedCart = cartItems.map(item => 
            item.id === productId ? { ...item, quantity: newQuantity } : item
        );
        
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        setCartItems(updatedCart);
        calculateTotal(updatedCart);
    };

    const handleCheckout = async () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        setProcessing(true);
        
        try {
            const userData = localStorage.getItem('user');
            const userId = userData ? JSON.parse(userData).id : 1;
            const user = userData ? JSON.parse(userData) : { username: 'Guest' };

            // Create order object
            const orderItems = cartItems.map(item => ({
                productId: item.id,
                productName: item.name,
                quantity: item.quantity,
                price: item.price
            }));

            const orderData = {
                userId: userId,
                username: user.username || 'Guest',
                items: orderItems,
                totalAmount: total,
                status: 'Pending',
                orderDate: new Date().toISOString()
            };

            // Try to save to backend
            try {
                await axios.post('http://localhost:8080/api/orders/create', orderData);
            } catch (error) {
                console.log("Backend not available, saving order to localStorage");
                // Save to localStorage as fallback
                saveOrderToLocalStorage(orderData);
            }

            // Also save to localStorage as backup
            saveOrderToLocalStorage(orderData);

            // Clear cart
            try {
                await axios.delete(`http://localhost:8080/api/cart/clear/${userId}`);
            } catch (error) {
                console.log("Could not clear cart from backend");
            }
            localStorage.removeItem('cart');
            
            setCartItems([]);
            setTotal(0);
            
            alert(`Order placed successfully!\nTotal: ₹${total.toFixed(2)}`);
            navigate('/orders');
            
        } catch (error) {
            console.error("Error placing order:", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setProcessing(false);
        }
    };

    const saveOrderToLocalStorage = (orderData) => {
        // Get existing orders
        const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        // Add new order with unique ID
        const newOrder = {
            ...orderData,
            id: Date.now() + Math.floor(Math.random() * 1000)
        };
        existingOrders.push(newOrder);
        localStorage.setItem('orders', JSON.stringify(existingOrders));
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h2 className="mb-4">🛒 My Cart</h2>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {cartItems.length === 0 ? (
                    <div className="text-center py-5">
                        <h4>Your cart is empty</h4>
                        <p className="text-muted">Start shopping to add items to your cart!</p>
                        <button className="btn btn-primary" onClick={() => navigate('/home')}>
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table className="table table-bordered table-hover">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Subtotal</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map(item => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <img
                                                        src={item.imageUrl || 'https://via.placeholder.com/50'}
                                                        alt={item.name}
                                                        style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
                                                        onError={(e) => {
                                                            e.target.src = 'https://via.placeholder.com/50?text=No+Image';
                                                        }}
                                                    />
                                                    <div>
                                                        <strong>{item.name}</strong>
                                                        <br />
                                                        <small className="text-muted">{item.category || 'General'}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>₹{item.price.toFixed(2)}</td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                        disabled={processing}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="mx-2" style={{ minWidth: '30px', textAlign: 'center' }}>
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                        disabled={processing}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>
                                            <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleRemove(item.id)}
                                                    disabled={processing}
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot className="table-light">
                                    <tr>
                                        <td colSpan="3" className="text-end fw-bold">Total:</td>
                                        <td className="fw-bold text-success">₹{total.toFixed(2)}</td>
                                        <td></td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <div>
                                <button 
                                    className="btn btn-outline-secondary me-2" 
                                    onClick={() => navigate('/home')}
                                    disabled={processing}
                                >
                                    Continue Shopping
                                </button>
                                <button 
                                    className="btn btn-outline-danger"
                                    onClick={() => {
                                        if (window.confirm('Are you sure you want to clear your cart?')) {
                                            localStorage.removeItem('cart');
                                            setCartItems([]);
                                            setTotal(0);
                                        }
                                    }}
                                    disabled={processing}
                                >
                                    Clear Cart
                                </button>
                            </div>
                            <div>
                                <span className="me-3">
                                    <strong>Total Items:</strong> {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
                                </span>
                                <button 
                                    className="btn btn-success btn-lg"
                                    onClick={handleCheckout}
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                            Processing...
                                        </>
                                    ) : (
                                        'Proceed to Checkout'
                                    )}
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

export default Cart;