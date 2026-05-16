import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login first');
      return;
    }
    addToCart(product, 1);
    alert('Added to cart!');
  };

  return (
    <Link to={`/product/${product._id}`} style={styles.cardLink}>
      <div style={styles.card}>
        <div style={styles.imageContainer}>
          {product.images && product.images[0] ? (
            <img src={product.images[0]} alt={product.title} style={styles.image} />
          ) : (
            <div style={styles.placeholderImage}>🍔</div>
          )}
        </div>
        
        <div style={styles.content}>
          <h3 style={styles.title}>{product.title}</h3>
          <div style={styles.location}><span>📍</span> {product.location || 'Gulshan'}</div>
          <div style={styles.rating}><span style={styles.stars}>⭐ {product.rating || 4.5}</span><span style={styles.reviewCount}>(200+ reviews)</span></div>
          <div style={styles.delivery}><span>🚚</span> Delivery: {product.deliveryTime || '25-35 min'}</div>
          <div style={styles.priceRow}><span style={styles.price}>৳{product.price}</span><span style={styles.minOrder}>Minimum order: ৳{product.price}</span></div>
          <button onClick={handleAddToCart} style={styles.addToCartBtn}>Add to Cart 🛒</button>
        </div>
      </div>
    </Link>
  );
};

const styles = {
  cardLink: { textDecoration: 'none' },
  card: { backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' },
  imageContainer: { height: '200px', backgroundColor: '#f9f9f9', overflow: 'hidden' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  placeholderImage: { width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px', backgroundColor: '#f0f0f0' },
  content: { padding: '15px', flex: 1 },
  title: { fontSize: '18px', fontWeight: 'bold', margin: '0 0 8px 0', color: '#333' },
  location: { fontSize: '13px', color: '#666', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' },
  rating: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' },
  stars: { fontSize: '14px', fontWeight: 'bold', color: '#ff9800' },
  reviewCount: { fontSize: '12px', color: '#999' },
  delivery: { fontSize: '13px', color: '#666', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' },
  priceRow: { marginBottom: '12px' },
  price: { fontSize: '20px', fontWeight: 'bold', color: '#ff6b35' },
  minOrder: { fontSize: '12px', color: '#999', marginLeft: '10px' },
  addToCartBtn: { width: '100%', padding: '10px', backgroundColor: '#ff6b35', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }
};

export default ProductCard;