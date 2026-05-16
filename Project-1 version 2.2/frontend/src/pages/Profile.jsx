import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user, checkAuth } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsLoading(true);
    setError('');
    setMessage('');
    try {
      const updateData = { name, email };
      if (password) updateData.password = password;
      await api.put('/auth/profile', updateData);
      await checkAuth();
      setMessage('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      setError('Update failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Back to Home Button */}
      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Back to Home
      </button>

      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.icon}>👤</span>
          <h2 style={styles.title}>My Profile</h2>
          <p style={styles.subtitle}>Manage your account information</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.errorBox}>{error}</div>}
          {message && <div style={styles.successBox}>{message}</div>}
          
          <div style={styles.infoRow}>
            <div style={styles.infoItem}>
              <label style={styles.label}>Account Type</label>
              <div style={styles.badge}>{user?.role === 'student' ? '🎓 Student' : user?.role === 'faculty' ? '👨‍🏫 Faculty' : '👔 Staff'}</div>
            </div>
            <div style={styles.infoItem}>
              <label style={styles.label}>Seller Status</label>
              <div style={styles.badge}>
                {user?.isSeller ? (user?.sellerApproved ? '✅ Approved Seller' : '⏳ Pending Approval') : '❌ Not a Seller'}
              </div>
            </div>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
          </div>
          
          <div style={styles.divider}>
            <span>Change Password</span>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>New Password</label>
            <input type="password" placeholder="Leave blank to keep current" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm New Password</label>
            <input type="password" placeholder="Confirm your new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={styles.input} />
          </div>
          
          <button type="submit" disabled={isLoading} style={styles.button}>
            {isLoading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    minHeight: '100vh', 
    backgroundColor: '#f0f2f5', 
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
  card: { 
    maxWidth: '600px', 
    width: '100%', 
    margin: '0 auto', 
    backgroundColor: '#fff', 
    borderRadius: '20px', 
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)', 
    padding: '40px' 
  },
  header: { textAlign: 'center', marginBottom: '30px' },
  icon: { fontSize: '48px', display: 'block', marginBottom: '10px' },
  title: { fontSize: '28px', color: '#333', marginBottom: '8px' },
  subtitle: { fontSize: '14px', color: '#666' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: '600', color: '#333' },
  input: { padding: '12px 16px', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px', outline: 'none' },
  button: { backgroundColor: '#ff6b35', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
  errorBox: { backgroundColor: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '10px', fontSize: '14px', textAlign: 'center' },
  successBox: { backgroundColor: '#dcfce7', color: '#16a34a', padding: '12px', borderRadius: '10px', fontSize: '14px', textAlign: 'center' },
  infoRow: { display: 'flex', gap: '20px', marginBottom: '10px', flexWrap: 'wrap' },
  infoItem: { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' },
  badge: { padding: '8px 12px', backgroundColor: '#f0f2f5', borderRadius: '8px', fontSize: '14px', color: '#333', fontWeight: '500' },
  divider: { textAlign: 'center', margin: '10px 0', position: 'relative', fontSize: '14px', color: '#999' }
};

export default Profile;