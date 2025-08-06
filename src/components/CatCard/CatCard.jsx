// src/components/CatCard/CatCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./CatCard.scss";

function CatCard({ item }) {
  return (
    <Link to={`/gigs?cat=${item.title.toLowerCase()}`}>
      <div className="catCard">
        <img src={item.img} alt={item.title} />
        <span className="title">{item.title}</span>
        <span className="desc">{item.desc}</span>
      </div>
    </Link>
  );
}

export default CatCard;
