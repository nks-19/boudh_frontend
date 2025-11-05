import React, { useState, useEffect, useRef } from 'react';
import BlockImage from './BlockImage';
import ComplaintPopup from '../ComplaintPopup/ComplaintPopup';
import './DistrictMap.css';

const DistrictMap = ({ complaintsData, setComplaintsData, addNotification }) => {
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [blinkingBlocks, setBlinkingBlocks] = useState({
    kantamal: false,
    boudh: false,
    harbhanga: false
  });
  const complaintTimeoutRef = useRef({});

  // Function to determine which image to use based on complaint count
  const getImageForBlock = (blockName, count) => {
    const basePath = '/images/';
    
    if (count >= 50) {
      return `${basePath}${blockName}_red.png`;
    } else if (count >= 25) {
      return `${basePath}${blockName}_orange.png`;
    } else {
      return `${basePath}${blockName}_green.png`;
    }
  };

  const blockData = {
    kantamal: {
      name: 'Kantamal',
      image: getImageForBlock('kantamal', complaintsData.kantamal),
      count: complaintsData.kantamal,
      position: { 
        top: '5.2%',    
        left: '8.77%',   
        width: '43.3%', 
        height: '85.1%', 
        zIndex: 2
      }
    },
    boudh: {
      name: 'Boudh',
      image: getImageForBlock('boudh', complaintsData.boudh),
      count: complaintsData.boudh,
      position: { 
        top: '1%',      
        left: '25%',    
        width: '44.6%', 
        height: '70.9%', 
        zIndex: 3
      }
    },
    harbhanga: {
      name: 'Harbhanga',
      image: getImageForBlock('harbhanga', complaintsData.harbhanga),
      count: complaintsData.harbhanga,
      position: { 
        top: '6.2%',  
        left: '48.01%', 
        width: '43.3%', 
        height: '82.7%', 
        zIndex: 2
      }
    }
  };

  const handleBlockClick = (blockName) => {
    setSelectedBlock(blockName);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setSelectedBlock(null);
  };

  // Handle new complaint with blinking effect
  const triggerBlinking = (blockName) => {
    console.log(`🔔 Triggering scaling for: ${blockName}`);
    
    // Set the block to blink
    setBlinkingBlocks(prev => ({
      ...prev,
      [blockName]: true
    }));
    
    // Clear previous timeout for this block
    if (complaintTimeoutRef.current[blockName]) {
      clearTimeout(complaintTimeoutRef.current[blockName]);
    }
    
    // Stop blinking after 10 seconds
    complaintTimeoutRef.current[blockName] = setTimeout(() => {
      console.log(`⏹️ Stopping scaling for: ${blockName}`);
      setBlinkingBlocks(prev => ({
        ...prev,
        [blockName]: false
      }));
    }, 10000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const randomBlock = ['kantamal', 'boudh', 'harbhanga'][Math.floor(Math.random() * 3)];
      const shouldAddComplaint = Math.random() > 0.85;
      
      if (shouldAddComplaint) {
        console.log(`📝 Adding complaint to: ${randomBlock}`);
        
        setComplaintsData(prev => ({
          ...prev,
          [randomBlock]: prev[randomBlock] + 1
        }));
        
        addNotification(`New complaint reported in ${blockData[randomBlock].name} block`);
        triggerBlinking(randomBlock);
      }
    }, 10000);

    return () => {
      clearInterval(interval);
      // Clear all timeouts
      Object.values(complaintTimeoutRef.current).forEach(timeout => {
        clearTimeout(timeout);
      });
    };
  }, [setComplaintsData, addNotification]);

  return (
    <div className="district-map-container">
      <div className="map-header">
        <h2>Boudh District - Interactive Crime Map</h2>
        <p>Click on any area to view complaint details</p>
        
        {/* Color Legend */}
        <div className="color-legend">
          <div className="legend-item">
            <div className="legend-color green"></div>
            <span>Low (&lt; 25 complaints)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color orange"></div>
            <span>Medium (25-49 complaints)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color red"></div>
            <span>High (50+ complaints)</span>
          </div>
        </div>
      </div>
      
      <div className="map-wrapper">
        <div className="district-map">
          {Object.entries(blockData).map(([key, block]) => (
            <BlockImage
              key={key}
              block={block}
              onClick={() => handleBlockClick(key)}
              isBlinking={blinkingBlocks[key]} 
            />
          ))}
        </div>
      </div>

      {showPopup && selectedBlock && (
        <ComplaintPopup
          block={blockData[selectedBlock]}
          onClose={handleClosePopup}
        />
      )}
    </div>
  );
};

export default DistrictMap;