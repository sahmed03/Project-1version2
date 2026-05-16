import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return <div style={styles.loadingContainer}><div style={styles.loader}></div><p>Loading products...</p></div>;
  }

  if (!products || products.length === 0) {
    return <div style={styles.emptyContainer}><p>No products found. Be the first to list one!</p></div>;
  }

  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' },
  loadingContainer: { textAlign: 'center', padding: '50px' },
  loader: { border: '4px solid #f3f3f3', borderTop: '4px solid #ff6b35', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 20px' },
  emptyContainer: { textAlign: 'center', padding: '50px', color: '#999' }
};

export default ProductGrid;