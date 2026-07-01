import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AnnouncementBanner.css';

const AnnouncementBanner = () => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/pricing/gift-card');
  };

  return (
    <div className="announcement-banner" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <p className="announcement-text">
        <i className="bi bi-heart-fill heart-icon"></i>
        {/* <span className="heart-icon">💗</span> */}
        What your valentine really wants...Buy V-Day Packs
        {/* <span className="heart-icon">💗</span> */}
        <i className="bi bi-heart-fill heart-icon"></i>
      </p>
    </div> 
  );
};

export default AnnouncementBanner;
