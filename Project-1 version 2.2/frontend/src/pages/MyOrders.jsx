import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/layout/Header';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div><Header /><div className="loading">Loading...</div></div>;

  return (
    <div>
      <Header />
      <div className="container">
        <h2>My Orders</h2>
        {orders.length === 0 && <p>No orders yet.</p>}
        {orders.map((order) => (
          <div key={order._id} style={styles.orderCard}>
            <p><strong>Order ID:</strong> {order._id}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Total:</strong> ৳{order.totalAmount}</p>
            <p><strong>Address:</strong> {order.deliveryAddress}</p>
            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
            <h4>Products:</h4>
            {order.products.map((item, idx) => <div key={idx}>{item.productId?.title} - {item.quantity} x ৳{item.price}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  orderCard: { background: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }
};

export default MyOrders;