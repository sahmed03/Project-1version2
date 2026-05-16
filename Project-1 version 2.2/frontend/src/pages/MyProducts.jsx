import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Header from '../components/layout/Header';

const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/users/my-products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await api.delete(`/products/${id}`);
        setProducts(products.filter(p => p._id !== id));
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  if (loading) return <div><Header /><div className="loading">Loading...</div></div>;

  return (
    <div>
      <Header />
      <div className="container">
        <h2>My Products</h2>
        <Link to="/create-product"><button>Add New Product</button></Link>
        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product._id} style={styles.card}>
              {product.images && product.images[0] && <img src={product.images[0]} alt={product.title} style={styles.image} />}
              <h3>{product.title}</h3>
              <p>Price: ৳{product.price}</p>
              <p>Status: {product.status}</p>
              <button onClick={() => handleDelete(product._id)} style={styles.deleteBtn}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' },
  card: { background: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  image: { width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' },
  deleteBtn: { background: '#dc3545', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }
};

export default MyProducts;