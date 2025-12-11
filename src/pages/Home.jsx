import React from 'react'
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>Celestial Archive</h1>
      <p>Collect the moments that stay with you.</p>

      <button onClick={() => navigate("/skyview")}>
        Let’s begin
      </button>
    </div>
  )
}

export default Home