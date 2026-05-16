import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BecomeSeller = () => {
  const [businessName, setBusinessName] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { checkAuth } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');
    
    try {
      await api.post('/users/become-seller', { 
        businessName, 
        businessDescription, 
        businessCategory, 
        phoneNumber 
      });
      await checkAuth();
      setMessage('✅ Seller request submitted successfully! Awaiting admin approval.');
      setTimeout(() => navigate('/'), 3000);
    } catch (error) {
      setError('❌ Failed to submit request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const businessCategories = [
    { value: 'Food and Restaurant', icon: '🍔', label: 'Food and Restaurant' },
    { value: 'Clothing and Stylies', icon: '👕', label: 'Clothing and Stylies' },
    { value: 'Used Item', icon: '📦', label: 'Used Item' }
  ];

  return (
    <div style={styles.container}>
      {/* Back to Home Button */}
      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Back to Home
      </button>

      <div style={styles.heroSection}>
        <span style={styles.heroIcon}>🚀</span>
        <h1 style={styles.heroTitle}>Start Selling on CampusMart</h1>
        <p style={styles.heroSubtitle}>Reach thousands of students, faculty, and staff members</p>
      </div>

      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.icon}>📝</span>
          <h2 style={styles.title}>Seller Application</h2>
          <p style={styles.subtitle}>Fill out the form below to become a seller</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.errorBox}>{error}</div>}
          {message && <div style={styles.successBox}>{message}</div>}

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>🏪</span>
              Business Name
              <span style={styles.required}>*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Zahin's Kitchen, Fashion Hub, TechStore"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>
              <span style={styles.labelIcon}>📖</span>
              Business Description
              <span style={styles.required}>*</span>
            </label>
            <textarea
              placeholder="Describe your business, products, and what makes you unique..."
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              rows="4"
              required
              style={styles.textarea}
            />
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>📂</span>
                Business Category
                <span style={styles.required}>*</span>
              </label>
              <select
                value={businessCategory}
                onChange={(e) => setBusinessCategory(e.target.value)}
                required
                style={styles.select}
              >
                <option value="">Select a category</option>
                {businessCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <span style={styles.labelIcon}>📞</span>
                Phone Number
                <span style={styles.required}>*</span>
              </label>
              <input
                type="tel"
                placeholder="e.g., 017XXXXXXXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.infoBox}>
            <span style={styles.infoIcon}>💡</span>
            <div>
              <strong>What happens next?</strong>
              <p>Our admin team will review your application within 24-48 hours. Once approved, you'll be able to start listing products immediately!</p>
            </div>
          </div>

          <div style={styles.buttonGroup}>
            <button type="button" onClick={() => navigate('/')} style={styles.cancelButton}>
              Cancel
            </button>
            <button type="submit" disabled={isLoading} style={styles.submitButton}>
              {isLoading ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    padding: '40px 20px',
    position: 'relative'
  },
  backButton: {
    position: 'absolute',
    top: '30px',
    left: '30px',
    backgroundColor: '#fff',
    color: '#ff6b35',
    border: '1px solid #ff6b35',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s',
    zIndex: 10
  },
  heroSection: {
    textAlign: 'center',
    marginBottom: '40px',
    marginTop: '20px'
  },
  heroIcon: {
    fontSize: '64px',
    display: 'block',
    marginBottom: '16px'
  },
  heroTitle: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '12px'
  },
  heroSubtitle: {
    fontSize: '18px',
    color: '#666'
  },
  card: {
    maxWidth: '700px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  header: {
    backgroundColor: '#ff6b35',
    padding: '30px',
    textAlign: 'center',
    color: '#fff'
  },
  icon: {
    fontSize: '48px',
    display: 'block',
    marginBottom: '12px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#fff'
  },
  subtitle: {
    fontSize: '14px',
    opacity: 0.9,
    color: '#fff'
  },
  form: {
    padding: '40px'
  },
  inputGroup: {
    marginBottom: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '0'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  labelIcon: {
    fontSize: '16px'
  },
  required: {
    color: '#ff6b35',
    marginLeft: '4px'
  },
  input: {
    padding: '14px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '15px',
    transition: 'all 0.3s',
    outline: 'none',
    fontFamily: 'inherit'
  },
  textarea: {
    padding: '14px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '15px',
    transition: 'all 0.3s',
    outline: 'none',
    fontFamily: 'inherit',
    resize: 'vertical'
  },
  select: {
    padding: '14px 16px',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    fontSize: '15px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    outline: 'none'
  },
  infoBox: {
    backgroundColor: '#e8f4f8',
    padding: '20px',
    borderRadius: '12px',
    display: 'flex',
    gap: '15px',
    marginBottom: '30px',
    marginTop: '10px'
  },
  infoIcon: {
    fontSize: '24px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    marginTop: '10px'
  },
  submitButton: {
    flex: 2,
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    color: '#666',
    border: '1px solid #ddd',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '14px',
    textAlign: 'center',
    marginBottom: '20px'
  },
  successBox: {
    backgroundColor: '#dcfce7',
    color: '#16a34a',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '14px',
    textAlign: 'center',
    marginBottom: '20px'
  }
};

// Add hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input:focus, textarea:focus, select:focus {
    border-color: #ff6b35 !important;
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1) !important;
  }
  button:hover {
    transform: translateY(-2px);
  }
  .submit-button:hover {
    background-color: #e55a2b !important;
  }
  .cancel-button:hover {
    background-color: #eee !important;
    border-color: #ccc !important;
  }
`;
document.head.appendChild(styleSheet);

export default BecomeSeller;