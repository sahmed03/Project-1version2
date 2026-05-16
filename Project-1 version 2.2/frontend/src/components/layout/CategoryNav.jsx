import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const CategoryNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentCategory = new URLSearchParams(location.search).get('category');

  const categories = [
    { name: 'Food', slug: 'food', icon: '🍔', color: '#ff6b35' },
    { name: 'Cloth and Style', slug: 'cloth-and-style', icon: '👕', color: '#4caf50' },
    { name: 'Used Materials', slug: 'used-materials', icon: '📦', color: '#9c27b0' }
  ];

  const handleCategoryClick = (slug) => {
    if (currentCategory === slug) {
      navigate('/');
    } else {
      navigate(`/?category=${slug}`);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryClick(cat.slug)}
            style={{
              ...styles.categoryBtn,
              backgroundColor: currentCategory === cat.slug ? cat.color : '#f5f5f5',
              color: currentCategory === cat.slug ? 'white' : '#333'
            }}
          >
            <span style={styles.icon}>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#fff', borderBottom: '1px solid #e0e0e0' },
  wrapper: { display: 'flex', justifyContent: 'center', gap: '10px', padding: '10px 20px', maxWidth: '1400px', margin: '0 auto' },
  categoryBtn: { display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: '500', transition: 'all 0.3s ease' },
  icon: { fontSize: '20px' }
};

export default CategoryNav;