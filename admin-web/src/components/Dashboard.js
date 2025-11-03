import React from 'react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Circulars', value: '12' },
    { label: 'Pending Requests', value: '5' },
    { label: 'Total Students', value: '150' },
    { label: 'Active Staff', value: '8' }
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-number">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="stat-card">
          <h3>Recent Activity</h3>
          <p>• New circular created</p>
          <p>• Bonafide request approved</p>
          <p>• User registered</p>
        </div>
        
        <div className="stat-card">
          <h3>Quick Actions</h3>
          <button className="btn" style={{ marginBottom: '0.5rem', width: '100%' }}>
            Create Circular
          </button>
          <button className="btn" style={{ width: '100%' }}>
            View Requests
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;