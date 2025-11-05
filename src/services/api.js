import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  // Get all complaints
  getComplaints: () => axios.get(`${API_BASE_URL}/complaints`),
  
  // Get complaints by block
  getComplaintsByBlock: (blockName) => axios.get(`${API_BASE_URL}/complaints/${blockName}`),
  
  // Subscribe to real-time notifications
  subscribeToNotifications: (callback) => {
    // For WebSocket implementation (backend developer will implement)
    if (typeof WebSocket !== 'undefined') {
      const ws = new WebSocket(process.env.REACT_APP_WS_URL || 'ws://localhost:5000');
      
      ws.onopen = () => {
        console.log('WebSocket connected');
      };
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'NEW_COMPLAINT') {
          callback(data.message, data.block);
        }
      };
      
      ws.onclose = () => {
        console.log('WebSocket disconnected');
      };
      
      return ws;
    }
    
    // Fallback to Server-Sent Events (SSE)
    const eventSource = new EventSource(`${API_BASE_URL}/notifications`);
    
    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'NEW_COMPLAINT') {
        callback(data.message, data.block);
      }
    };
    
    eventSource.onerror = (error) => {
      console.error('SSE error:', error);
      eventSource.close();
    };
    
    return eventSource;
  },
  
  // Unsubscribe from notifications
  unsubscribeFromNotifications: (subscription) => {
    if (subscription.close) {
      subscription.close();
    }
  }
};