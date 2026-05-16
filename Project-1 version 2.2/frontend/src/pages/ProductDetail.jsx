import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Header from '../components/layout/Header';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product, quantity);
    alert('Added to cart!');
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product, quantity);
    navigate('/cart');
  };

  if (loading) return <div><Header /><div className="loading">Loading...</div></div>;
  if (!product) return <div><Header /><div className="loading">Product not found</div></div>;

  return (
    <div>
      <Header />
      <div className="container">
        <div style={styles.container}>
          {product.images && product.images[0] && <img src={product.images[0]} alt={product.title} style={styles.image} />}
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <h3>Price: ৳{product.price}</h3>
          <div><label>Quantity: </label><input type="number" min="1" max={product.stock || 10} value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} style={styles.qtyInput} /></div>
          <p><strong>Category:</strong> {product.category?.name}</p>
          <p><strong>Seller:</strong> {product.sellerId?.name}</p>
          {product.negotiable && <p>✅ Price Negotiable</p>}
          <div style={styles.buttonGroup}>
            <button onClick={handleAddToCart}>Add to Cart</button>
            <button onClick={handleBuyNow}>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '600px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  image: { maxWidth: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' },
  qtyInput: { width: '80px', margin: '10px', padding: '5px' },
  buttonGroup: { display: 'flex', gap: '10px', marginTop: '20px' }
};

export default ProductDetail;