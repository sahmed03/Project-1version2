import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateProduct = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('new');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('other');
  const [negotiable, setNegotiable] = useState(false);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      const mainCategories = response.data.filter(cat => cat.parentCategory === null);
      setCategories(mainCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    
    // Create preview URLs
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('condition', condition);
    formData.append('category', category);
    formData.append('subcategory', subcategory);
    formData.append('negotiable', negotiable);
    
    for (let i = 0; i < images.length; i++) {
      formData.append('images', images[i]);
    }

    try {
      await api.post('/products', formData, { 
        headers: { 'Content-Type': 'multipart/form-data' } 
      });
      navigate('/my-products');
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const selectedCategoryName = categories.find(cat => cat._id === category)?.name;
  const showCondition = selectedCategoryName !== 'Food' && selectedCategoryName !== 'Cloth and Style';

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/my-products')} style={styles.backButton}>
          ← Back to My Products
        </button>
        <div style={styles.headerContent}>
          <span style={styles.headerIcon}>📦</span>
          <h1 style={styles.headerTitle}>Add New Product</h1>
          <p style={styles.headerSubtitle}>List your item for sale on CampusMart</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Two Column Layout */}
        <div style={styles.formGrid}>
          {/* Left Column */}
          <div style={styles.leftColumn}>
            {/* Image Upload Section */}
            <div style={styles.section}>
              <label style={styles.sectionLabel}>
                <span style={styles.sectionIcon}>🖼️</span>
                Product Images
                <span style={styles.required}>*</span>
              </label>
              <div style={styles.uploadArea}>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  style={styles.fileInput}
                  id="fileInput"
                  required
                />
                <label htmlFor="fileInput" style={styles.uploadLabel}>
                  <span style={styles.uploadIcon}>📸</span>
                  <span>Click or drag images here</span>
                  <span style={styles.uploadHint}>Upload up to 5 images (JPG, PNG)</span>
                </label>
              </div>
              
              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <div style={styles.previewGrid}>
                  {imagePreviews.map((preview, index) => (
                    <div key={index} style={styles.previewItem}>
                      <img src={preview} alt={`Preview ${index + 1}`} style={styles.previewImage} />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        style={styles.removeImageBtn}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description Section */}
            <div style={styles.section}>
              <label style={styles.sectionLabel}>
                <span style={styles.sectionIcon}>📝</span>
                Product Description
                <span style={styles.required}>*</span>
              </label>
              <textarea
                placeholder="Describe your product in detail... Include features, condition, reason for selling, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="6"
                required
                style={styles.textarea}
              />
            </div>
          </div>

          {/* Right Column */}
          <div style={styles.rightColumn}>
            {/* Basic Info Section */}
            <div style={styles.section}>
              <label style={styles.sectionLabel}>
                <span style={styles.sectionIcon}>🏷️</span>
                Basic Information
              </label>
              
              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>Product Title</label>
                <input
                  type="text"
                  placeholder="e.g., Fresh Chicken Burger, Nike Shoes, Physics Lab Kit"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.row}>
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Price (BDT)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    style={styles.input}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    style={styles.select}
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={styles.row}>
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Subcategory</label>
                  <select
                    value={subcategory}
                    onChange={(e) => setSubcategory(e.target.value)}
                    style={styles.select}
                  >
                    <option value="food">Food</option>
                    <option value="clothing">Clothing</option>
                    <option value="electronics">Electronics</option>
                    <option value="lab equipment">Lab Equipment</option>
                    <option value="textbook">Textbook</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {showCondition && (
                  <div style={styles.inputGroup}>
                    <label style={styles.inputLabel}>Condition</label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      style={styles.select}
                    >
                      <option value="new">🆕 New</option>
                      <option value="like new">✨ Like New</option>
                      <option value="good">👍 Good</option>
                      <option value="fair">📦 Fair</option>
                    </select>
                  </div>
                )}
              </div>

              <div style={styles.checkboxGroup}>
                <label style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={negotiable}
                    onChange={(e) => setNegotiable(e.target.checked)}
                    style={styles.checkbox}
                  />
                  <span>💰 Price is negotiable</span>
                </label>
              </div>
            </div>

            {/* Tips Section */}
            <div style={styles.tipsBox}>
              <span style={styles.tipsIcon}>💡</span>
              <div>
                <strong>Tips for a great listing:</strong>
                <ul style={styles.tipsList}>
                  <li>Use clear, high-quality photos</li>
                  <li>Be honest about product condition</li>
                  <li>Set a reasonable price</li>
                  <li>Provide detailed description</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button type="button" onClick={() => navigate('/my-products')} style={styles.cancelButton}>
            Cancel
          </button>
          <button type="submit" disabled={loading} style={styles.submitButton}>
            {loading ? 'Creating Product...' : '✨ Create Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    padding: '40px 20px'
  },
  header: {
    maxWidth: '1200px',
    margin: '0 auto 30px auto'
  },
  backButton: {
    backgroundColor: '#fff',
    color: '#ff6b35',
    border: '1px solid #ff6b35',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '20px',
    transition: 'all 0.3s'
  },
  headerContent: {
    textAlign: 'center'
  },
  headerIcon: {
    fontSize: '48px',
    display: 'block',
    marginBottom: '12px'
  },
  headerTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px'
  },
  headerSubtitle: {
    fontSize: '16px',
    color: '#666'
  },
  form: {
    maxWidth: '1200px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0',
    padding: '40px'
  },
  leftColumn: {
    paddingRight: '30px',
    borderRight: '1px solid #e0e0e0'
  },
  rightColumn: {
    paddingLeft: '30px'
  },
  section: {
    marginBottom: '30px'
  },
  sectionLabel: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  sectionIcon: {
    fontSize: '20px'
  },
  required: {
    color: '#ff6b35',
    marginLeft: '4px'
  },
  uploadArea: {
    border: '2px dashed #ddd',
    borderRadius: '12px',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'border-color 0.3s'
  },
  fileInput: {
    display: 'none'
  },
  uploadLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    color: '#666'
  },
  uploadIcon: {
    fontSize: '40px'
  },
  uploadHint: {
    fontSize: '12px',
    color: '#999'
  },
  previewGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
    gap: '10px',
    marginTop: '15px'
  },
  previewItem: {
    position: 'relative',
    aspectRatio: '1'
  },
  previewImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  removeImageBtn: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px'
  },
  inputGroup: {
    marginBottom: '16px'
  },
  inputLabel: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#555',
    marginBottom: '6px'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    fontSize: '15px',
    transition: 'all 0.3s',
    outline: 'none'
  },
  textarea: {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    fontSize: '15px',
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
    transition: 'all 0.3s'
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    fontSize: '15px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    outline: 'none'
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '0'
  },
  checkboxGroup: {
    marginTop: '16px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer'
  },
  tipsBox: {
    backgroundColor: '#e8f4f8',
    padding: '20px',
    borderRadius: '12px',
    display: 'flex',
    gap: '15px',
    marginTop: '20px'
  },
  tipsIcon: {
    fontSize: '24px'
  },
  tipsList: {
    marginTop: '8px',
    paddingLeft: '20px',
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.6'
  },
  actionButtons: {
    display: 'flex',
    gap: '15px',
    padding: '20px 40px 40px 40px',
    borderTop: '1px solid #e0e0e0',
    backgroundColor: '#fafafa'
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#ff6b35',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.3s'
  },
  cancelButton: {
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
  }
};

// Add focus effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input:focus, textarea:focus, select:focus {
    border-color: #ff6b35 !important;
    box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1) !important;
  }
  .upload-area:hover {
    border-color: #ff6b35 !important;
    background-color: #fef9f5;
  }
  button:hover {
    transform: translateY(-2px);
  }
`;
document.head.appendChild(styleSheet);

export default CreateProduct;