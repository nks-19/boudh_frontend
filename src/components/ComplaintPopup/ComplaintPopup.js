import React from 'react';
import './ComplaintPopup.css';

const ComplaintPopup = ({ block, onClose }) => {
  // Mock complaint details - this will come from backend
  const complaintDetails = {
    kantamal: [
      { id: 'KHD-101', type: 'Pickpocket', location: 'Market Area', date: '2024-01-15', status: 'Under Investigation' },
      { id: 'KHD-108', type: 'Bike Theft', location: 'Parking Area', date: '2024-01-14', status: 'Resolved' },
      { id: 'KHD-102', type: 'Pickpocket', location: 'Town Center', date: '2024-01-13', status: 'Under Investigation' }
    ],
    boudh: [
      { id: 'KHD-103', type: 'Pickpocket', location: 'Bus Stand', date: '2024-01-16', status: 'Under Investigation' },
      { id: 'KHD-104', type: 'Pickpocket', location: 'Market Area', date: '2024-01-12', status: 'Resolved' }
    ],
    harbhanga: [
      { id: 'KHD-105', type: 'Pickpocket', location: 'Shopping Complex', date: '2024-01-17', status: 'Under Investigation' },
      { id: 'KHD-109', type: 'Bike Theft', location: 'Roadside', date: '2024-01-15', status: 'Under Investigation' },
      { id: 'KHD-110', type: 'Bike Theft', location: 'Parking Lot', date: '2024-01-14', status: 'New' }
    ]
  };

  const complaints = complaintDetails[block.name.toLowerCase()] || [];

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return '#e74c3c';
      case 'Under Investigation': return '#f39c12';
      case 'Resolved': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getCrimeTypeColor = (type) => {
    switch (type) {
      case 'Pickpocket': return '#8e44ad';
      case 'Bike Theft': return '#c0392b';
      default: return '#34495e';
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="popup-header">
          <h2>{block.name} Block - Complaint Details</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="popup-body">
          <div className="summary-section">
            <div className="summary-card">
              <h3>Total Complaints</h3>
              <div className="count-badge">{block.count}</div>
            </div>
            <div className="summary-card">
              <h3>Active Cases</h3>
              <div className="count-badge active">
                {complaints.filter(c => c.status !== 'Resolved').length}
              </div>
            </div>
            <div className="summary-card">
              <h3>Resolved</h3>
              <div className="count-badge resolved">
                {complaints.filter(c => c.status === 'Resolved').length}
              </div>
            </div>
          </div>

          <div className="complaints-section">
            <h3>Recent Complaints</h3>
            {complaints.length > 0 ? (
              <div className="complaints-list">
                {complaints.map((complaint) => (
                  <div key={complaint.id} className="complaint-item">
                    <div className="complaint-header">
                      <span className="complaint-id">{complaint.id}</span>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(complaint.status) }}
                      >
                        {complaint.status}
                      </span>
                    </div>
                    <div className="complaint-details">
                      <div className="detail-row">
                        <span className="detail-label">Type:</span>
                        <span 
                          className="crime-type"
                          style={{ color: getCrimeTypeColor(complaint.type) }}
                        >
                          {complaint.type}
                        </span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Location:</span>
                        <span className="detail-value">{complaint.location}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Date:</span>
                        <span className="detail-value">{complaint.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-complaints">
                <p>No complaints reported in this block.</p>
              </div>
            )}
          </div>

          <div className="popup-footer">
            <p className="last-updated">
              Last updated: {new Date().toLocaleString()}
            </p>
            <button className="refresh-btn" onClick={() => window.location.reload()}>
              Refresh Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintPopup;