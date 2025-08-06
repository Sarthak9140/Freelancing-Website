import React from 'react';
import { Link } from "react-router-dom";
import "./ProjectCard.scss";

function ProjectCard({ item }) {
  return (
    // <Link to={`/gigs?cat=${item.cat?.toLowerCase() || ""}`}>
    <Link to={`/gigs?cat=${encodeURIComponent(item.cat?.toLowerCase() || "")}`}>

      <div className="ProjectCard">
        <img src={item.img} alt={item.cat} />
        <div className="info">
          <img src={item.pp} alt={item.username} />
          <div className="texts">
            <h2>{item.cat}</h2>
            <span>{item.username}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
