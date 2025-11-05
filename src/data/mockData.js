export const initialComplaintsData = {
  kantamal: 14,    // Green (< 25)
  boudh: 30,       // Orange (≥ 25, < 50)
  harbhanga: 29   // Red (≥ 50)
};

export const blockDetails = {
  kantamal: {
    name: 'Kantamal',
    totalComplaints: 14,
    complaints: [
      { id: 'KHD-101', type: 'Pickpocket', location: 'Kantamal Main Market', date: '2024-01-15', status: 'Under Investigation' }
    ]
  },
  boudh: {
    name: 'Boudh',
    totalComplaints: 32,
    complaints: [
      { id: 'KHD-103', type: 'Pickpocket', location: 'Central Market', date: '2024-01-16', status: 'Under Investigation' }
    ]
  },
  harbhanga: {
    name: 'Harbhanga', 
    totalComplaints: 67,
    complaints: [
      { id: 'KHD-105', type: 'Pickpocket', location: 'Shopping Complex', date: '2024-01-17', status: 'Under Investigation' }
    ]
  }
};