
import React, { useEffect, useState } from 'react';

const BlockImage = ({ block, onClick, isBlinking = false }) => {
  const [isScaling, setIsScaling] = useState(false);
  const [hasBeenClicked, setHasBeenClicked] = useState(false);

  // Control the scaling effect based on isBlinking prop
  useEffect(() => {
    console.log(`🔄 BlockImage ${block.name}: isBlinking = ${isBlinking}, hasBeenClicked = ${hasBeenClicked}`);
    
    if (isBlinking && !hasBeenClicked) {
      console.log(`🎯 Starting outward scaling for: ${block.name}`);
      setIsScaling(true);
      
      // Stop scaling after 10 seconds
      const timer = setTimeout(() => {
        console.log(`⏹️ Stopping scaling for: ${block.name}`);
        setIsScaling(false);
      }, 10000);
      
      return () => clearTimeout(timer);
    } else {
      setIsScaling(false);
    }
  }, [isBlinking, hasBeenClicked, block.name]);

  const handleClick = () => {
    // Stop blinking when clicked
    console.log(`🖱️ Clicked ${block.name}, stopping scaling`);
    setHasBeenClicked(true);
    setIsScaling(false);
    onClick();
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.zIndex = '100';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.zIndex = block.position.zIndex || 1;
  };

  return (
    <div
      className={`block-image-container ${isScaling ? 'scaling-outward' : ''}`}
      style={{
        position: 'absolute',
        top: block.position.top,
        left: block.position.left,
        width: block.position.width,
        height: block.position.height,
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        overflow: 'visible',
        border: 'none',
        margin: '0',
        padding: '0',
        zIndex: block.position.zIndex || 1,
        transformOrigin: 'center',
      }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={block.image}
        alt={block.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
          margin: '0',
          padding: '0',
          transition: 'all 0.3s ease-in-out'
        }}
      />
      
      {/* Complaint Number */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'black',
          fontSize: '20px',
          fontWeight: 'bold',
          textShadow: '3px 3px 15px rgba(0, 0, 0, 1)',
          zIndex: 20,
          pointerEvents: 'none',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        {block.count}
      </div>
    </div>
  );
};

export default BlockImage;