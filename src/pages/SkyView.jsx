import React from 'react'
import { useNavigate } from "react-router-dom";
import { useState } from 'react';

const SkyView = () => {
  const navigate = useNavigate();
  const [stars, setStars] = useState([]);
  const handleAddStar = () => {
    const newStar = { id: Date.now() };
    setStars(prev => [...prev, newStar]);
  };
  
  return (
    <div className="skyview">
      <h1>Skyview</h1>
      <p>Collect the moments that stay with you.</p>

      <p>Total Stars: {stars.length}</p>
      <div>
        {stars.map(star => (
          <div key={star.id} style={{ fontSize: "32px" }}>
            ⭐
          </div>
        ))}
      </div>

      <button onClick={handleAddStar}>
        Make a Star
      </button>
      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  )
}

export default SkyView