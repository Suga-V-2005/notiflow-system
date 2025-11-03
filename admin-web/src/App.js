import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import { circularsAPI, bonafideAPI, usersAPI, statsAPI } from './services/api';
import './App.css';

const Icons = {
  dashboard: '📊',
  circulars: '📢', 
  bonafide: '📄',
  users: '👥',
  add: '➕',
  edit: '✏️',
  delete: '🗑️',
  approve: '✅',
  reject: '❌',
  loading: '⏳'
};

function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  
  // Data states
  const [stats, setStats] = useState({});
  const [circulars, setCirculars] = useState([]);
  const [bonafideRequests, setBonafideRequests] = useState([]);
  const [users, setUsers] = useState([]);
  
  // Form states
  const [circularForm, setCircularForm] = useState({ title: '', content: '', category: 'ACADEMIC' });
  const [showUserModal, setShowUserModal] = useState(false);
  const [userForm, setUserForm] = useState({ 
    name: '', email: '', role: 'student', studentId: '', department: '', password: '' 
  });

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Load data when user logs in
  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, circularsRes, bonafideRes, usersRes] = await Promise.all([
        statsAPI.getDashboard(),
        circularsAPI.getAll(),
        bonafideAPI.getAll(),
        usersAPI.getAll()
      ]);

      setStats(statsRes.data);
      setCirculars(circularsRes.data);
      setBonafideRequests(bonafideRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setCirculars([]);
    setBonafideRequests([]);
    setUsers([]);
    setStats({});
  };

  const handleCreateCircular = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await circularsAPI.create(circularForm);
      alert('Circular created successfully!');
      setCircularForm({ title: '', content: '', category: 'ACADEMIC' });
      loadDashboardData(); // Refresh data
    } catch (error) {
      alert('Error creating circular');
      console.error('Create circular error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await usersAPI.create(userForm);
      alert(`User "${userForm.name}" created successfully!`);
      setUserForm({ name: '', email: '', role: 'student', studentId: '', department: '', password: '' });
      setShowUserModal(false);
      loadDashboardData(); // Refresh data
    } catch (error) {
      alert('Error creating user');
      console.error('Create user error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBonafideAction = async (requestId, action) => {
    setLoading(true);
    try {
      await bonafideAPI.updateStatus(requestId, { 
        status: action, 
        comments: `${action} by admin` 
      });
      alert(`Request ${action} successfully!`);
      loadDashboardData(); // Refresh data
    } catch (error) {
      alert(`Error ${action} request`);
      console.error('Bonafide action error:', error);
    } finally {
      setLoading(false);
    }
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setUserForm({...userForm, password});
  };

  // Show login if not authenticated
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <h1>Notiflow Admin</h1>
          <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>
            Welcome, {user.name}
          </div>
        </div>
        
        <nav className="nav-menu">
          {[
            { key: 'dashboard', label: 'Dashboard', icon: '📊' },
            { key: 'circulars', label: 'Circulars', icon: '📢' },
            { key: 'bonafide', label: 'Bonafide', icon: '📄' },
            { key: 'users', label: 'User Management', icon: '👥' }
          ].map(item => (
            <button
              key={item.key}
              className={`nav-item ${activeTab === item.key ? 'active' : ''}`}
              onClick={() => setActiveTab(item.key)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <button 
          className="nav-item" 
          onClick={handleLogout}
          style={{ marginTop: 'auto', background: 'rgba(239, 68, 68, 0.2)', color: '#fecaca' }}
        >
          <span>🚪</span>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {loading && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: '#10b981',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            zIndex: 1000
          }}>
            {Icons.loading} Loading...
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="dashboard">
            <div className="dashboard-header">
              <h2>Welcome back, {user.name}! 👋</h2>
              <p>Here's what's happening with your institution today.</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{stats.totalCirculars || 0}</div>
                <div className="stat-label">Total Circulars</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.pendingRequests || 0}</div>
                <div className="stat-label">Pending Requests</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.totalStudents || 0}</div>
                <div className="stat-label">Total Students</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{stats.totalStaff || 0}</div>
                <div className="stat-label">Active Staff</div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="content-card">
              <h3>Quick Actions</h3>
              <div className="quick-actions">
                <div className="action-card" onClick={() => setActiveTab('circulars')}>
                  <div className="action-icon">📢</div>
                  <div>Create Circular</div>
                </div>
                <div className="action-card" onClick={() => setActiveTab('bonafide')}>
                  <div className="action-icon">📄</div>
                  <div>Manage Requests</div>
                </div>
                <div className="action-card" onClick={() => setShowUserModal(true)}>
                  <div className="action-icon">👥</div>
                  <div>Add New User</div>
                </div>
              </div>
            </div>

            {/* Recent Circulars */}
            <div className="content-card">
              <h3>Recent Circulars</h3>
              {circulars.slice(0, 5).map(circular => (
                <div key={circular._id} style={{ 
                  padding: '1rem', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  marginBottom: '0.5rem'
                }}>
                  <div style={{ fontWeight: '600', color: '#1e293b' }}>{circular.title}</div>
                  <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
                    {new Date(circular.createdAt).toLocaleDateString()} • {circular.category}
                  </div>
                </div>
              ))}
              {circulars.length === 0 && (
                <div style={{ color: '#64748b', textAlign: 'center', padding: '2rem' }}>
                  No circulars yet. Create your first one!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Other tabs remain the same but now use real data */}
        {activeTab === 'circulars' && (
          <div>
            <div className="dashboard-header">
              <h2>Circular Management</h2>
              <p>Create and manage institution circulars</p>
            </div>

            <div className="content-card">
              <h3>Create New Circular</h3>
              <form onSubmit={handleCreateCircular}>
                <div className="form-group">
                  <label>Circular Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter circular title..."
                    value={circularForm.title}
                    onChange={(e) => setCircularForm({...circularForm, title: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    className="form-control"
                    value={circularForm.category}
                    onChange={(e) => setCircularForm({...circularForm, category: e.target.value})}
                    disabled={loading}
                  >
                    <option value="ACADEMIC">Academic</option>
                    <option value="EVENT">Event</option>
                    <option value="NOTICE">General Notice</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Circular Content</label>
                  <textarea
                    className="form-control"
                    rows="6"
                    placeholder="Enter circular content..."
                    value={circularForm.content}
                    onChange={(e) => setCircularForm({...circularForm, content: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? Icons.loading : Icons.add} 
                  {loading ? ' Publishing...' : ' Publish Circular'}
                </button>
              </form>
            </div>

            {/* Existing Circulars */}
            <div className="content-card">
              <h3>Existing Circulars ({circulars.length})</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {circulars.map(circular => (
                    <tr key={circular._id}>
                      <td>{circular.title}</td>
                      <td>{circular.category}</td>
                      <td>{new Date(circular.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge status-${circular.status || 'published'}`}>
                          {circular.status || 'PUBLISHED'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {circulars.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
                        No circulars created yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bonafide' && (
          <div>
            <div className="dashboard-header">
              <h2>Bonafide Certificate Requests</h2>
              <p>Manage student bonafide certificate applications</p>
            </div>

            <div className="content-card">
              <h3>All Requests ({bonafideRequests.length})</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Student</th>
                    <th>Purpose</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bonafideRequests.map((request) => (
                    <tr key={request._id}>
                      <td>
                        <strong>{request.requestId}</strong>
                        {request.urgency === 'urgent' && (
                          <div style={{ color: '#ef4444', fontSize: '0.8rem' }}>URGENT</div>
                        )}
                      </td>
                      <td>
                        {request.student?.name || 'Unknown Student'}
                      </td>
                      <td>{request.purpose}</td>
                      <td>{new Date(request.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge status-${request.status}`}>
                          {request.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button 
                            className="btn btn-success"
                            onClick={() => handleBonafideAction(request._id, 'approved')}
                            disabled={loading || request.status === 'approved'}
                          >
                            {Icons.approve} Approve
                          </button>
                          <button 
                            className="btn btn-danger"
                            onClick={() => handleBonafideAction(request._id, 'rejected')}
                            disabled={loading || request.status === 'rejected'}
                          >
                            {Icons.reject} Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {bonafideRequests.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
                        No bonafide requests yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <div className="dashboard-header">
              <h2>User Management</h2>
              <p>Create and manage staff & student accounts</p>
              <button 
                className="btn btn-primary"
                onClick={() => setShowUserModal(true)}
                style={{ marginTop: '1rem' }}
              >
                {Icons.add} Add New User
              </button>
            </div>

            <div className="content-card">
              <h3>All Users ({users.length})</h3>
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Student ID</th>
                    <th>Department</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div className="user-avatar">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div style={{ fontWeight: '600' }}>{user.name}</div>
                            <div style={{ color: '#64748b', fontSize: '0.8rem' }}>
                              {user.role.toUpperCase()}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span className="status-badge" style={{ 
                          background: user.role === 'admin' ? '#fee2e2' : 
                                    user.role === 'staff' ? '#fef3c7' : '#dcfce7',
                          color: user.role === 'admin' ? '#dc2626' : 
                                user.role === 'staff' ? '#92400e' : '#166534'
                        }}>
                          {user.role.toUpperCase()}
                        </span>
                      </td>
                      <td>{user.studentId || '-'}</td>
                      <td>{user.department}</td>
                      <td>
                        <span className="status-badge status-approved">
                          {user.status?.toUpperCase() || 'ACTIVE'}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Add User Modal */}
        {showUserModal && (
          <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3 style={{ marginBottom: '1.5rem', color: '#1e293b' }}>Add New User</h3>
              
              <form onSubmit={handleCreateUser}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter full name"
                    value={userForm.name}
                    onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email address"
                    value={userForm.email}
                    onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <select
                    className="form-control"
                    value={userForm.role}
                    onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                    disabled={loading}
                  >
                    <option value="student">Student</option>
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                {userForm.role === 'student' && (
                  <>
                    <div className="form-group">
                      <label>Student ID</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., REC00001"
                        value={userForm.studentId}
                        onChange={(e) => setUserForm({...userForm, studentId: e.target.value})}
                        required
                        disabled={loading}
                      />
                    </div>
                    <div className="form-group">
                      <label>Department</label>
                      <select
                        className="form-control"
                        value={userForm.department}
                        onChange={(e) => setUserForm({...userForm, department: e.target.value})}
                        required
                        disabled={loading}
                      >
                        <option value="">Select Department</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                      </select>
                    </div>
                  </>
                )}

                {userForm.role !== 'student' && (
                  <div className="form-group">
                    <label>Department</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter department"
                      value={userForm.department}
                      onChange={(e) => setUserForm({...userForm, department: e.target.value})}
                      required
                      disabled={loading}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label>Password</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Generate or enter password"
                      value={userForm.password}
                      onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                      required
                      disabled={loading}
                    />
                    <button 
                      type="button" 
                      className="btn btn-outline"
                      onClick={generatePassword}
                      disabled={loading}
                    >
                      Generate
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? Icons.loading : Icons.add} 
                    {loading ? ' Creating...' : ' Create User'}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => setShowUserModal(false)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;