import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const Checkout = () => {
  const [address, setAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [loading, setLoading] = useState(false);
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      navigate('/');
      return;
    }
    setLoading(true);
    const orderProducts = cartItems.map(item => ({ 
      productId: item.productId, 
      quantity: item.quantity 
    }));
    try {
      await api.post('/orders', { 
        products: orderProducts, 
        deliveryAddress: `${fullName}\n${address}\n${deliveryNote}`,
        contactNumber 
      });
      clearCart();
      alert('✅ Order placed successfully!');
      navigate('/my-orders');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('❌ Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <div style={styles.emptyCard}>
          <span style={styles.emptyIcon}>🛒</span>
          <h2>Your Cart is Empty</h2>
          <p>Add some items to your cart before checking out</p>
          <button onClick={() => navigate('/')} style={styles.shopBtn}>
            Continue Shopping →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/cart')} style={styles.backButton}>
          ← Back to Cart
        </button>
        <h1 style={styles.title}>Checkout</h1>
        <p style={styles.subtitle}>Complete your order information</p>
      </div>

      <div style={styles.checkoutGrid}>
        {/* Left Column - Order Summary */}
        <div style={styles.orderSummary}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>📋</span>
            Order Summary
          </h3>
          
          <div style={styles.itemsList}>
            {cartItems.map((item) => (
              <div key={item.productId} style={styles.orderItem}>
                <div style={styles.itemInfo}>
                  {item.image ? (
                    <img src={item.image} alt={item.title} style={styles.itemImage} />
                  ) : (
                    <div style={styles.itemPlaceholder}>📦</div>
                  )}
                  <div>
                    <h4 style={styles.itemTitle}>{item.title}</h4>
                    <p style={styles.itemQuantity}>Quantity: {item.quantity}</p>
                  </div>
                </div>
                <div style={styles.itemPrice}>৳{item.price * item.quantity}</div>
              </div>
            ))}
          </div>

          <div style={styles.priceBreakdown}>
            <div style={styles.breakdownRow}>
              <span>Subtotal ({cartItems.length} items)</span>
              <span>৳{getCartTotal()}</span>
            </div>
            <div style={styles.breakdownRow}>
              <span>Delivery Fee</span>
              <span style={{ color: '#28a745' }}>FREE</span>
            </div>
            <div style={styles.breakdownDivider}></div>
            <div style={styles.totalRow}>
              <span>Total Amount</span>
              <span style={styles.totalAmount}>৳{getCartTotal()}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Delivery Information Form */}
        <div style={styles.deliveryInfo}>
          <h3 style={styles.sectionTitle}>
            <span style={styles.sectionIcon}>🚚</span>
            Delivery Information
          </h3>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Full Name <span style={styles.required}>*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Delivery Address <span style={styles.required}>*</span>
              </label>
              <textarea
                placeholder="Street address, building number, area, landmark"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows="3"
                required
                style={styles.textarea}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Contact Number <span style={styles.required}>*</span>
              </label>
              <input
                type="tel"
                placeholder="e.g., 017XXXXXXXX"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Delivery Note (Optional)</label>
              <textarea
                placeholder="Gate code, floor number, special instructions..."
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                rows="2"
                style={styles.textarea}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Payment Method <span style={styles.required}>*</span>
              </label>
              <div style={styles.paymentOptions}>
                <label style={styles.paymentOption}>
                  <input
                    type="radio"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={styles.radio}
                  />
                  <span style={styles.paymentIcon}>💵</span>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Pay when you receive the order</p>
                  </div>
                </label>
                <label style={styles.paymentOption}>
                  <input
                    type="radio"
                    value="bkash"
                    checked={paymentMethod === 'bkash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={styles.radio}
                  />
                  <span style={styles.paymentIcon}>📱</span>
                  <div>
                    <strong>bKash / Nagad</strong>
                    <p>Mobile banking payment</p>
                  </div>
                </label>
              </div>
            </div>

            <div style={styles.infoBox}>
              <span style={styles.infoIcon}>ℹ️</span>
              <div>
                <strong>Delivery Information</strong>
                <p>Free delivery on all orders. Estimated delivery: 2-3 business days.</p>
              </div>
            </div>

            <div style={styles.buttonGroup}>
              <button type="button" onClick={() => navigate('/cart')} style={styles.cancelBtn}>
                Back to Cart
              </button>
              <button type="submit" disabled={loading} style={styles.placeOrderBtn}>
                {loading ? 'Placing Order...' : '✅ Place Order'}
              </button>
            </div>
          </form>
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
    marginBottom: '30px'
  },
  backButton: {
    backgroundColor: 'transparent',
    color: '#ff6b35',
    border: 'none',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '15px',
    padding: '0'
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
  checkoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '30px'
  },
  orderSummary: {
    backgroundColor: '#fff',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    height: 'fit-content',
    position: 'sticky',
    top: '100px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    paddingBottom: '15px',
    borderBottom: '2px solid #f0f0f0'
  },
  sectionIcon: {
    fontSize: '24px'
  },
  itemsList: {
    maxHeight: '400px',
    overflowY: 'auto',
    marginBottom: '20px'
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 0',
    borderBottom: '1px solid #f0f0f0'
  },
  itemInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  itemImage: {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: '10px'
  },
  itemPlaceholder: {
    width: '60px',
    height: '60px',
    backgroundColor: '#f0f0f0',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '30px'
  },
  itemTitle: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px'
  },
  itemQuantity: {
    fontSize: '12px',
    color: '#999'
  },
  itemPrice: {
    fontWeight: 'bold',
    color: '#ff6b35',
    fontSize: '16px'
  },
  priceBreakdown: {
    marginTop: '20px',
    paddingTop: '15px',
    borderTop: '1px solid #e0e0e0'
  },
  breakdownRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '14px',
    color: '#666'
  },
  breakdownDivider: {
    height: '1px',
    backgroundColor: '#e0e0e0',
    margin: '12px 0'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  },
  totalAmount: {
    color: '#ff6b35',
    fontSize: '22px'
  },
  deliveryInfo: {
    backgroundColor: '#fff',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  },
  required: {
    color: '#ff6b35'
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '15px',
    transition: 'all 0.3s',
    outline: 'none'
  },
  textarea: {
    padding: '12px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    fontSize: '15px',
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
    transition: 'all 0.3s'
  },
  paymentOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: '5px'
  },
  paymentOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    backgroundColor: '#fafafa'
  },
  paymentIcon: {
    fontSize: '24px'
  },
  radio: {
    width: '18px',
    height: '18px',
    cursor: 'pointer'
  },
  infoBox: {
    backgroundColor: '#e8f4f8',
    padding: '15px',
    borderRadius: '10px',
    display: 'flex',
    gap: '12px',
    fontSize: '13px',
    color: '#555'
  },
  infoIcon: {
    fontSize: '20px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    marginTop: '10px'
  },
  placeOrderBtn: {
    flex: 1,
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#fff',
    color: '#666',
    border: '1px solid #ddd',
    padding: '14px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  emptyContainer: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa'
  },
  emptyCard: {
    textAlign: 'center',
    padding: '50px',
    backgroundColor: '#fff',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    maxWidth: '400px'
  },
  emptyIcon: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '20px'
  },
  shopBtn: {
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px'
  }
};

// Add focus effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input:focus, textarea:focus {
    border-color: #ff6b35 !important;
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1) !important;
  }
  .payment-option:hover {
    border-color: #ff6b35 !important;
    background-color: #fff5f0 !important;
  }
  button:hover {
    transform: translateY(-2px);
  }
`;
document.head.appendChild(styleSheet);

export default Checkout;