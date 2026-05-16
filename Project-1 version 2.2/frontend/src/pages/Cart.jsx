import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyCart}>
          <span style={styles.emptyIcon}>🛒</span>
          <h2 style={styles.emptyTitle}>Your Cart is Empty</h2>
          <p style={styles.emptyText}>Looks like you haven't added any items yet</p>
          <button onClick={() => navigate('/')} style={styles.shopNowBtn}>
            Start Shopping →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Shopping Cart</h1>
        <p style={styles.subtitle}>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      <div style={styles.cartGrid}>
        {/* Cart Items Table */}
        <div style={styles.itemsSection}>
          <div style={styles.tableHeader}>
            <div style={styles.headerProduct}>Product</div>
            <div style={styles.headerPrice}>Price</div>
            <div style={styles.headerQuantity}>Quantity</div>
            <div style={styles.headerTotal}>Total</div>
            <div style={styles.headerAction}></div>
          </div>

          {cartItems.map((item) => (
            <div key={item.productId} style={styles.cartItem}>
              <div style={styles.productInfo}>
                {item.image ? (
                  <img src={item.image} alt={item.title} style={styles.productImage} />
                ) : (
                  <div style={styles.productPlaceholder}>📦</div>
                )}
                <div>
                  <h4 style={styles.productTitle}>{item.title}</h4>
                  <p style={styles.productSeller}>Seller: CampusMart</p>
                </div>
              </div>
              
              <div style={styles.productPrice}>৳{item.price}</div>
              
              <div style={styles.productQuantity}>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  style={styles.qtyBtn}
                >
                  −
                </button>
                <span style={styles.qtyValue}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  style={styles.qtyBtn}
                >
                  +
                </button>
              </div>
              
              <div style={styles.productTotal}>৳{item.price * item.quantity}</div>
              
              <div style={styles.productAction}>
                <button
                  onClick={() => removeFromCart(item.productId)}
                  style={styles.removeBtn}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div style={styles.summarySection}>
          <h3 style={styles.summaryTitle}>Order Summary</h3>
          
          <div style={styles.summaryRow}>
            <span>Subtotal ({cartItems.length} items)</span>
            <span>৳{getCartTotal()}</span>
          </div>
          
          <div style={styles.summaryRow}>
            <span>Delivery Fee</span>
            <span style={{ color: '#28a745' }}>FREE</span>
          </div>
          
          <div style={styles.summaryDivider}></div>
          
          <div style={styles.summaryTotal}>
            <span>Total Amount</span>
            <span style={styles.totalAmount}>৳{getCartTotal()}</span>
          </div>
          
          <button onClick={handleCheckout} style={styles.checkoutBtn}>
            Proceed to Checkout →
          </button>
          
          <button onClick={() => navigate('/')} style={styles.continueBtn}>
            Continue Shopping
          </button>
          
          <button onClick={clearCart} style={styles.clearCartBtn}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa'
  },
  header: {
    marginBottom: '30px',
    textAlign: 'center'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#666'
  },
  cartGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: '30px'
  },
  itemsSection: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr 1.5fr 1fr 0.5fr',
    padding: '15px 10px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    marginBottom: '15px',
    fontWeight: 'bold',
    color: '#666',
    fontSize: '14px'
  },
  headerProduct: { gridColumn: '1' },
  headerPrice: { gridColumn: '2', textAlign: 'center' },
  headerQuantity: { gridColumn: '3', textAlign: 'center' },
  headerTotal: { gridColumn: '4', textAlign: 'center' },
  headerAction: { gridColumn: '5', textAlign: 'center' },
  
  cartItem: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr 1.5fr 1fr 0.5fr',
    alignItems: 'center',
    padding: '20px 10px',
    borderBottom: '1px solid #e0e0e0',
    transition: 'background 0.3s'
  },
  productInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  productImage: {
    width: '70px',
    height: '70px',
    objectFit: 'cover',
    borderRadius: '12px'
  },
  productPlaceholder: {
    width: '70px',
    height: '70px',
    backgroundColor: '#f0f0f0',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '30px'
  },
  productTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px'
  },
  productSeller: {
    fontSize: '12px',
    color: '#999'
  },
  productPrice: {
    textAlign: 'center',
    fontWeight: '500',
    color: '#555'
  },
  productQuantity: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px'
  },
  qtyBtn: {
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    backgroundColor: '#f0f0f0',
    border: 'none',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.3s'
  },
  qtyValue: {
    fontSize: '16px',
    fontWeight: '500',
    minWidth: '30px',
    textAlign: 'center'
  },
  productTotal: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#ff6b35'
  },
  productAction: {
    textAlign: 'center'
  },
  removeBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '8px',
    transition: 'background 0.3s'
  },
  
  summarySection: {
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    height: 'fit-content',
    position: 'sticky',
    top: '100px'
  },
  summaryTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '1px solid #e0e0e0'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    fontSize: '14px',
    color: '#666'
  },
  summaryDivider: {
    height: '1px',
    backgroundColor: '#e0e0e0',
    margin: '15px 0'
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  totalAmount: {
    color: '#ff6b35',
    fontSize: '22px'
  },
  checkoutBtn: {
    width: '100%',
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background 0.3s'
  },
  continueBtn: {
    width: '100%',
    backgroundColor: 'transparent',
    color: '#ff6b35',
    border: '1px solid #ff6b35',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'all 0.3s'
  },
  clearCartBtn: {
    width: '100%',
    backgroundColor: 'transparent',
    color: '#dc3545',
    border: '1px solid #dc3545',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'all 0.3s'
  },
  emptyCart: {
    textAlign: 'center',
    padding: '80px 20px',
    backgroundColor: '#fff',
    borderRadius: '24px',
    maxWidth: '500px',
    margin: '0 auto'
  },
  emptyIcon: {
    fontSize: '80px',
    display: 'block',
    marginBottom: '20px'
  },
  emptyTitle: {
    fontSize: '24px',
    color: '#333',
    marginBottom: '10px'
  },
  emptyText: {
    fontSize: '16px',
    color: '#666',
    marginBottom: '30px'
  },
  shopNowBtn: {
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};

// Add hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  .qty-btn:hover {
    background-color: #ff6b35 !important;
    color: #fff !important;
  }
  .remove-btn:hover {
    background-color: #fee2e2 !important;
  }
  .cart-item:hover {
    background-color: #fafafa;
  }
  button:hover {
    transform: translateY(-2px);
  }
`;
document.head.appendChild(styleSheet);

export default Cart;