import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div>
      <h1>THUC HANH 2</h1>
      <ul>
        <li><Link to="/weather">Weather App</Link></li>
        <li><Link to="/students">Student List</Link></li>
        <li><Link to="/news">News</Link></li>
      </ul>
    </div>
  );
};

export default Home;
