import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import SearchBar from '../common/SearchBar';

const Header = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header style={styles.header}>
      <div style={styles.topBar}>
        <div style={styles.logo}>
          <Link to="/" style={styles.logoLink}>
            <span style={styles.logoIcon}>🛒</span>
            <span style={styles.logoText}>Campus<span style={{ color: '#ff6b35' }}>Mart</span></span>
          </Link>
        </div>

        <div style={styles.navButtons}>
          <Link to="/" style={styles.navLink}>Home</Link>
          {!user ? (
            <>
              <Link to="/login" style={styles.navLink}>Login</Link>
              <Link to="/register" style={styles.navLink}>Register</Link>
            </>
          ) : (
            <>
              <Link to="/profile" style={styles.navLink}>Profile</Link>
              <Link to="/my-products" style={styles.navLink}>My Products</Link>
              <Link to="/my-orders" style={styles.navLink}>My Orders</Link>
              <Link to="/cart" style={styles.cartLink}>
                Cart 🛒 {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
              </Link>
              {/* ✅ Become Seller - Show only if not already a seller */}
              {!user.isSeller && (
                <Link to="/become-seller" style={styles.navLink}>Become Seller</Link>
              )}
              {user.email === 'admin@campusmart.com' && (
                <Link to="/admin" style={styles.navLink}>Admin</Link>
              )}
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          )}
        </div>
      </div>

      <div style={styles.searchContainer}>
        <SearchBar />
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 40px',
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%'
  },
  logo: { flexShrink: 0 },
  logoLink: { textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' },
  logoIcon: { fontSize: '28px' },
  logoText: { fontSize: '24px', fontWeight: 'bold', color: '#333' },
  navButtons: { display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' },
  navLink: { textDecoration: 'none', color: '#555', fontSize: '16px', fontWeight: '500', transition: 'color 0.3s' },
  cartLink: { textDecoration: 'none', color: '#555', fontSize: '16px', fontWeight: '500', position: 'relative' },
  cartBadge: { position: 'absolute', top: '-10px', right: '-15px', backgroundColor: '#ff6b35', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '12px' },
  logoutBtn: { background: 'none', border: 'none', color: '#dc3545', fontSize: '16px', fontWeight: '500', cursor: 'pointer' },
  searchContainer: { padding: '10px 40px 20px 40px', maxWidth: '1400px', margin: '0 auto', width: '100%' }
};

export default Header;