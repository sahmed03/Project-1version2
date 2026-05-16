import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} style={styles.form}>
      <div style={styles.searchWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Search for products or businesses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Search</button>
      </div>
    </form>
  );
};

const styles = {
  form: { width: '100%' },
  searchWrapper: { display: 'flex', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: '50px', padding: '5px 15px', border: '1px solid #e0e0e0' },
  searchIcon: { fontSize: '20px', marginRight: '10px', color: '#999' },
  input: { flex: 1, padding: '12px 0', border: 'none', backgroundColor: 'transparent', fontSize: '16px', outline: 'none' },
  button: { backgroundColor: '#ff6b35', color: 'white', border: 'none', padding: '8px 25px', borderRadius: '50px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }
};

export default SearchBar;