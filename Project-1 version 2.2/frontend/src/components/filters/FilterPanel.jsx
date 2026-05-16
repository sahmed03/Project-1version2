import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const FilterPanel = ({ onFilterChange }) => {
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const locationHook = useLocation();
  const navigate = useNavigate();
  
  const category = new URLSearchParams(locationHook.search).get('category');
  const isUsedMaterials = category === 'used-materials';

  useEffect(() => {
    const filters = {
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      condition,
      location,
      sortBy
    };
    if (onFilterChange) onFilterChange(filters);
  }, [priceRange, condition, location, sortBy]);

  const handleClearFilters = () => {
    setPriceRange({ min: '', max: '' });
    setCondition('');
    setLocation('');
    setSortBy('newest');
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.title}>Filters</h3>
        <button onClick={handleClearFilters} style={styles.clearBtn}>Clear All</button>
      </div>

      {/* Price Range - Fixed Layout */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Price Range (BDT)</h4>
        <div style={styles.priceRangeContainer}>
          <div style={styles.priceInputWrapper}>
            <span style={styles.priceLabel}>Min</span>
            <input
              type="number"
              placeholder="0"
              value={priceRange.min}
              onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
              style={styles.priceInput}
            />
          </div>
          <span style={styles.priceSeparator}>—</span>
          <div style={styles.priceInputWrapper}>
            <span style={styles.priceLabel}>Max</span>
            <input
              type="number"
              placeholder="Any"
              value={priceRange.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
              style={styles.priceInput}
            />
          </div>
        </div>
      </div>

      {/* Condition (only for Used Materials) */}
      {isUsedMaterials && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>Condition</h4>
          <select value={condition} onChange={(e) => setCondition(e.target.value)} style={styles.select}>
            <option value="">All Conditions</option>
            <option value="new">New</option>
            <option value="like new">Like New</option>
            <option value="good">Good</option>
            <option value="fair">Fair</option>
          </select>
        </div>
      )}

      {/* Subcategory for Used Materials */}
      {isUsedMaterials && (
        <div style={styles.section}>
          <h4 style={styles.sectionTitle}>Subcategory</h4>
          <div style={styles.checkboxGroup}>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" value="lab equipment" /> Lab Equipment
            </label>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" value="textbook" /> Textbook
            </label>
            <label style={styles.checkboxLabel}>
              <input type="checkbox" value="electronics" /> Electronics
            </label>
          </div>
        </div>
      )}

      {/* Location */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Location</h4>
        <input
          type="text"
          placeholder="Enter area name..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* Sort By */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Sort By</h4>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={styles.select}>
          <option value="newest">Newest First</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: '120px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid #eee'
  },
  title: { fontSize: '18px', fontWeight: 'bold', margin: 0 },
  clearBtn: { background: 'none', border: 'none', color: '#ff6b35', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
  section: { marginBottom: '24px' },
  sectionTitle: { fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#333' },
  
  // Price Range Styles - Fixed
  priceRangeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    backgroundColor: '#f8f9fa',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid #e0e0e0'
  },
  priceInputWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  priceLabel: {
    fontSize: '11px',
    color: '#999',
    fontWeight: '500'
  },
  priceInput: {
    width: '100%',
    padding: '10px 8px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: '#fff'
  },
  priceSeparator: {
    color: '#999',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: '#fff',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  select: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    backgroundColor: '#fff',
    cursor: 'pointer'
  },
  checkboxGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    cursor: 'pointer',
    color: '#555'
  }
};

export default FilterPanel;