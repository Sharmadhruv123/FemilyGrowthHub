import { useState, useEffect } from 'react';
import { updateService, type UpdateItem } from '../services/updateService';
import { Lock, LogOut, Plus, Trash2 } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'News' as 'Event' | 'Thought' | 'News',
    date: new Date().toISOString().split('T')[0],
    content: '',
    imageUrl: ''
  });

  async function loadUpdates() {
    const data = await updateService.getUpdates();
    setUpdates(data);
  }

  useEffect(() => {
    if (isAuthenticated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadUpdates();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateService.addUpdate(formData);
      await loadUpdates();
      
      // Reset form
      setFormData({
        title: '',
        category: 'News',
        date: new Date().toISOString().split('T')[0],
        content: '',
        imageUrl: ''
      });
    } catch (err) {
      console.error(err);
      alert('Failed to add update');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this update?')) {
      await updateService.deleteUpdate(id);
      await loadUpdates();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-container">
        <div className="admin-login-card">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: '#374151' }}>
            <Lock size={48} />
          </div>
          <h2 style={{ marginBottom: '1.5rem', color: '#111827' }}>Admin Access</h2>
          <form onSubmit={handleLogin}>
            <div className="admin-form-group">
              <input 
                type="password" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
            </div>
            {error && <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</p>}
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.75rem' }}>
              Unlock Dashboard
            </button>
          </form>
          <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
            Hint: default password is "admin123"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-dashboard-layout">
        <div className="admin-header">
          <h1 style={{ color: '#111827', margin: 0 }}>Content Dashboard</h1>
          <button 
            onClick={() => setIsAuthenticated(false)} 
            className="btn-dark"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="admin-card">
          <h2 style={{ marginBottom: '1.5rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> Add New Update
          </h2>
          
          <form onSubmit={handleSubmitUpdate}>
            <div className="admin-form-row">
              <div className="admin-form-group" style={{ flex: 2 }}>
                <label>Title</label>
                <input required type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g., Upcoming Webinar on Parenting" />
              </div>
              <div className="admin-form-group">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange}>
                  <option value="Event">Event</option>
                  <option value="Thought">Thought</option>
                  <option value="News">News</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>Date</label>
                <input required type="date" name="date" value={formData.date} onChange={handleInputChange} />
              </div>
            </div>
            
            <div className="admin-form-group">
              <label>Image URL (Optional)</label>
              <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} placeholder="https://example.com/image.jpg" />
            </div>
            
            <div className="admin-form-group">
              <label>Content</label>
              <textarea required name="content" value={formData.content} onChange={handleInputChange} rows={6} placeholder="Write your post here..."></textarea>
            </div>
            
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Update'}
            </button>
          </form>
        </div>

        <div className="admin-card">
          <h2 style={{ marginBottom: '1.5rem', color: '#374151' }}>Published Updates</h2>
          
          {updates.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem 0' }}>No updates published yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Title</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {updates.map(update => (
                    <tr key={update.id}>
                      <td>{new Date(update.date).toLocaleDateString()}</td>
                      <td>
                        <span className={`admin-badge ${update.category.toLowerCase()}`}>
                          {update.category}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500 }}>{update.title}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button onClick={() => handleDelete(update.id)} className="btn-danger" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
