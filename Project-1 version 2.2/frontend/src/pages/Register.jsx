import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await register(name, email, password, role);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <span style={styles.icon}>📝</span>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join CampusMart today</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.errorBox}>{error}</div>}
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>University Email</label>
            <input type="email" placeholder="your@university.edu" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={styles.select}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="staff">Staff</option>
            </select>
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
          </div>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={styles.input} />
          </div>
          
          <button type="submit" disabled={isLoading} style={styles.button}>
            {isLoading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        
        <div style={styles.footer}>
          <p>Already have an account? <Link to="/login" style={styles.link}>Login</Link></p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', padding: '20px' },
  card: { maxWidth: '500px', width: '100%', backgroundColor: '#fff', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', padding: '40px' },
  header: { textAlign: 'center', marginBottom: '30px' },
  icon: { fontSize: '48px', display: 'block', marginBottom: '10px' },
  title: { fontSize: '28px', color: '#333', marginBottom: '8px' },
  subtitle: { fontSize: '14px', color: '#666' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: '600', color: '#333' },
  input: { padding: '12px 16px', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px', outline: 'none' },
  select: { padding: '12px 16px', border: '1px solid #ddd', borderRadius: '10px', fontSize: '16px', backgroundColor: '#fff', cursor: 'pointer' },
  button: { backgroundColor: '#ff6b35', color: '#fff', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
  errorBox: { backgroundColor: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '10px', fontSize: '14px', textAlign: 'center' },
  footer: { textAlign: 'center', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #eee' },
  link: { color: '#ff6b35', textDecoration: 'none', fontWeight: '500' }
};

export default Register;