import React, { useState, useEffect, useRef } from 'react';
import DistrictMap from './components/DistrictMap/DistrictMap';
import Notification from './components/Notification/Notification';
import { initialComplaintsData } from './data/mockData';
import { api } from './services/api';
import './App.css';

function App() {
  const [notifications, setNotifications] = useState([]);
  const [complaintsData, setComplaintsData] = useState(initialComplaintsData);
  const subscriptionRef = useRef(null);

  const addNotification = (message, block = null) => {
    const newNotification = {
      id: Date.now(),
      message,
      timestamp: new Date().toLocaleTimeString(),
      block
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(notif => notif.id !== newNotification.id));
    }, 5000);
  };

  const handleNewComplaint = (message, block) => {
    if (block && complaintsData[block.toLowerCase()] !== undefined) {
      setComplaintsData(prev => ({
        ...prev,
        [block.toLowerCase()]: prev[block.toLowerCase()] + 1
      }));
    }
    
    addNotification(message, block);
  };

  // Real-time subscription
  useEffect(() => {
    subscriptionRef.current = api.subscribeToNotifications(handleNewComplaint);
    
    return () => {
      if (subscriptionRef.current) {
        api.unsubscribeFromNotifications(subscriptionRef.current);
      }
    };
  }, []);

  // Load initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const response = await api.getComplaints();
        setComplaintsData(response.data);
      } catch (error) {
        console.log('Using mock data for development');
        setComplaintsData(initialComplaintsData);
      }
    };

    fetchInitialData();
  }, []);

  return (
    <div className="App">
      <div className="app-grid">
        {/* Left Side - Dashboard */}
        <div className="dashboard-panel">
          <header className="dashboard-header">
            <h1>Boudh District Crime Dashboard</h1>
          </header>
          
          <div className="stats-container">
            <div className="main-stat">
              <div className="stat-number">
                {Object.values(complaintsData).reduce((a, b) => a + b, 0)}
              </div>
              <div className="stat-label">TOTAL COMPLAINTS</div>
            </div>
            
            <div className="main-stat">
              <div className="stat-number">{Object.keys(complaintsData).length}</div>
              <div className="stat-label">AREAS</div>
            </div>

            <div className="block-stats">
              <h3>Complaints by Block</h3>
              <div className="block-stat-item">
                <span className="block-name">Kantamal</span>
                <span className="block-count">{complaintsData.kantamal}</span>
              </div>
              <div className="block-stat-item">
                <span className="block-name">Boudh</span>
                <span className="block-count">{complaintsData.boudh}</span>
              </div>
              <div className="block-stat-item">
                <span className="block-name">Harbhanga</span>
                <span className="block-count">{complaintsData.harbhanga}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Map */}
        <div className="map-panel">
          <Notification notifications={notifications} />
          
          <DistrictMap 
            complaintsData={complaintsData}
            setComplaintsData={setComplaintsData}
            addNotification={addNotification}
          />
        </div>
      </div>
    </div>
  );
}

export default App;