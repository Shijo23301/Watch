import React from "react";
import "./Card.css";

export default function Card({n}) {
  return (
    <div className="card">
      <img
        src={n.image}
        alt="Luxury Watch"
      />

      <h2>{n.name}</h2>

      <p className="brand">Brand: {n.brand}</p>

      <p className="details">
        {n.description}
      </p>

      <p className="rating">⭐ {n.rating}</p>

      <h3 className="price">₹{n.price}</h3>

      <button className="details-btn">View Details</button>
    </div>
  );
}