import React, { useState } from 'react';

const Circulars = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'ACADEMIC'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Circular created!');
    setFormData({ title: '', content: '', category: 'ACADEMIC' });
  };

  return (
    <div>
      <h2>Manage Circulars</h2>
      
      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '1.5rem', borderRadius: '8px' }}>
        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Category</label>
          <select 
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="ACADEMIC">Academic</option>
            <option value="EVENT">Event</option>
            <option value="NOTICE">Notice</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Content</label>
          <textarea 
            rows="5"
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            required 
          />
        </div>
        
        <button type="submit" className="btn">Create Circular</button>
      </form>
    </div>
  );
};

export default Circulars;