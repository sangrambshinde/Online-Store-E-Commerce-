// src/components/Home.jsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
    const [products, setProducts] = useState([]);
    const [saleProducts, setSaleProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [cartMessage, setCartMessage] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        setError("");
        try {
            // Use the correct endpoint: /product/all (not /api/products/all)
            const response = await axios.get("http://localhost:8080/product/all");
            console.log("Products fetched:", response.data);
            const allProducts = response.data;
            setProducts(allProducts);
            
            const saleItems = allProducts.filter(product => product.discount > 0 || product.isOnSale);
            setSaleProducts(saleItems);
        } catch (error) {
            console.error("Error fetching products:", error);
            setError("Failed to load products. Please check if backend server is running.");
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async (productId) => {
        try {
            const userData = localStorage.getItem('user');
            const userId = userData ? JSON.parse(userData).id : 1;
            
            const cartItem = {
                userId: userId,
                productId: productId,
                quantity: 1
            };
            
            await axios.post("http://localhost:8080/api/cart/add", cartItem);
            setCartMessage("Product added to cart successfully!");
            setTimeout(() => setCartMessage(""), 3000);
        } catch (error) {
            console.error("Error adding to cart:", error);
            // Fallback to localStorage
            const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
            const existingItem = existingCart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                const product = products.find(p => p.id === productId);
                existingCart.push({ ...product, quantity: 1 });
            }
            
            localStorage.setItem('cart', JSON.stringify(existingCart));
            setCartMessage("Product added to cart!");
            setTimeout(() => setCartMessage(""), 3000);
        }
    };

    const filterProducts = () => {
        let filtered = products;
        
        if (searchTerm.trim()) {
            filtered = filtered.filter(product => 
                product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        if (selectedCategory !== "All") {
            filtered = filtered.filter(product => 
                product.category === selectedCategory
            );
        }
        
        return filtered;
    };

    const filteredProducts = filterProducts();
    const categories = ["All", "Electronics", "Clothing", "Home & Kitchen", "Sports"];

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2">Loading products...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                {error && (
                    <div className="alert alert-danger" role="alert">
                        <strong>Error:</strong> {error}
                        <button className="btn btn-sm btn-outline-danger ms-3" onClick={fetchProducts}>
                            Retry
                        </button>
                    </div>
                )}

                {cartMessage && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        {cartMessage}
                        <button type="button" className="btn-close" onClick={() => setCartMessage("")}></button>
                    </div>
                )}

                <div className="bg-primary text-white p-4 rounded text-center" 
                     style={{ 
                         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                         boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                     }}>
                    <h2 className="display-4 fw-bold">Welcome To Our Online Store</h2>
                    <p className="lead">🎉 Big Sale - Up To 50% OFF on selected items!</p>
                    <div className="mt-3">
                        <span className="badge bg-warning text-dark fs-5 me-2">🔥 Limited Time</span>
                        <span className="badge bg-light text-dark fs-5">Free Shipping</span>
                    </div>
                </div>

                <div className="row mt-4 mb-4">
                    <div className="col-md-6">
                        <div className="input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="🔍 Search for products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button className="btn btn-outline-secondary" onClick={() => setSearchTerm("")}>
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="btn-group w-100 flex-wrap" role="group">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={`btn ${selectedCategory === category ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {saleProducts.length > 0 && selectedCategory === "All" && !searchTerm && (
                    <div className="mb-4">
                        <h3 className="text-danger">🔥 Hot Sale Items</h3>
                        <div className="row">
                            {saleProducts.slice(0, 4).map(product => (
                                <div className="col-md-3 col-sm-6 mb-3" key={product.id}>
                                    <div className="card h-100 border-danger">
                                        <div className="position-relative">
                                            <img
                                                src={product.imageUrl || 'https://via.placeholder.com/300x200?text=Product'}
                                                height="150"
                                                className="card-img-top"
                                                alt={product.name}
                                                style={{ objectFit: 'cover' }}
                                                onError={(e) => {
                                                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                                                }}
                                            />
                                            <span className="position-absolute top-0 start-0 badge bg-danger m-2">
                                                -{product.discount || 20}%
                                            </span>
                                        </div>
                                        <div className="card-body text-center">
                                            <h6 className="card-title">{product.name}</h6>
                                            <div>
                                                <span className="text-danger fw-bold">₹{product.price}</span>
                                                {product.originalPrice && (
                                                    <span className="text-muted text-decoration-line-through ms-2">
                                                        ₹{product.originalPrice}
                                                    </span>
                                                )}
                                            </div>
                                            <button
                                                className="btn btn-sm btn-danger mt-2"
                                                onClick={() => handleAddToCart(product.id)}
                                            >
                                                Quick Add
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3>
                        {searchTerm ? `Search Results for "${searchTerm}"` : 'All Products'}
                        <span className="badge bg-secondary ms-2">{filteredProducts.length} items</span>
                    </h3>
                    <button className="btn btn-sm btn-outline-primary" onClick={fetchProducts}>
                        🔄 Refresh
                    </button>
                </div>

                <div className="row">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <div className="col-md-4 col-lg-3 mb-4" key={product.id}>
                                <div className="card shadow h-100 product-card">
                                    <div className="position-relative">
                                        <img
                                            src={product.imageUrl || 'https://via.placeholder.com/400x250?text=Product'}
                                            height="200"
                                            className="card-img-top"
                                            alt={product.name}
                                            style={{ objectFit: 'cover' }}
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/400x250?text=No+Image';
                                            }}
                                        />
                                        {product.discount > 0 && (
                                            <span className="position-absolute top-0 start-0 badge bg-danger m-2">
                                                -{product.discount}%
                                            </span>
                                        )}
                                        {product.stock !== undefined && product.stock < 10 && (
                                            <span className="position-absolute top-0 end-0 badge bg-warning text-dark m-2">
                                                Low Stock
                                            </span>
                                        )}
                                    </div>

                                    <div className="card-body d-flex flex-column">
                                        {product.category && (
                                            <div className="mb-2">
                                                <span className="badge bg-secondary">{product.category}</span>
                                                {product.rating && (
                                                    <span className="badge bg-warning text-dark ms-1">
                                                        ★ {product.rating}
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <h5 className="card-title">{product.name}</h5>
                                        <p className="card-text text-muted small">
                                            {product.description ? product.description.substring(0, 60) : 'No description available'}...
                                        </p>

                                        <div className="mt-auto">
                                            <div className="mb-2">
                                                <h4 className="text-success d-inline">₹{product.price}</h4>
                                                {product.originalPrice && product.discount > 0 && (
                                                    <span className="text-muted text-decoration-line-through ms-2">
                                                        ₹{product.originalPrice}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="d-grid gap-2">
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => handleAddToCart(product.id)}
                                                >
                                                    🛒 Add To Cart
                                                </button>
                                                <button
                                                    className="btn btn-outline-dark btn-sm"
                                                    onClick={() => navigate(`/product/${product.id}`)}
                                                >
                                                    View Details →
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12 text-center py-5">
                            <h4>No products found</h4>
                            <p className="text-muted">Try adjusting your search or filter</p>
                            <button 
                                className="btn btn-primary"
                                onClick={() => {
                                    setSearchTerm("");
                                    setSelectedCategory("All");
                                    fetchProducts();
                                }}
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>

                <footer className="mt-5 py-3 border-top">
                    <div className="text-center text-muted">
                        <p>© 2024 Online Store. All rights reserved.</p>
                        <div className="d-flex justify-content-center gap-3 flex-wrap">
                            <span>📧 support@onlinestore.com</span>
                            <span>📞 +91 12345 67890</span>
                            <span>📍 India</span>
                        </div>
                    </div>
                </footer>
            </div>

            <style>{`
                .product-card {
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .product-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 10px 25px rgba(0,0,0,0.2) !important;
                }
                .product-card img {
                    transition: transform 0.3s;
                }
                .product-card:hover img {
                    transform: scale(1.03);
                }
                .btn-group .btn {
                    flex: 1;
                }
                @media (max-width: 768px) {
                    .btn-group {
                        flex-wrap: wrap;
                    }
                    .btn-group .btn {
                        flex: 1 0 auto;
                        margin-bottom: 4px;
                    }
                }
            `}</style>
        </>
    );
}

export default Home;