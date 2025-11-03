import React from 'react';

const Bonafide = () => {
  const requests = [
    { id: 'REQ-001', student: 'Suga V', purpose: 'Visa Application', status: 'Approved' },
    { id: 'REQ-002', student: 'John Doe', purpose: 'Bank Loan', status: 'Pending' }
  ];

  return (
    <div>
      <h2>Bonafide Requests</h2>
      
      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Request ID</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Student</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Purpose</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.75rem' }}>{req.id}</td>
                <td style={{ padding: '0.75rem' }}>{req.student}</td>
                <td style={{ padding: '0.75rem' }}>{req.purpose}</td>
                <td style={{ padding: '0.75rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px', 
                    backgroundColor: req.status === 'Approved' ? '#dcfce7' : '#fef3c7',
                    color: req.status === 'Approved' ? '#166534' : '#92400e'
                  }}>
                    {req.status}
                  </span>
                </td>
                <td style={{ padding: '0.75rem' }}>
                  <button className="btn" style={{ marginRight: '0.5rem' }}>Approve</button>
                  <button className="btn" style={{ background: '#ef4444' }}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bonafide;