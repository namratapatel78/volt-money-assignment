// src/components/HeroDetails.jsx
import React from "react";
import { getHeroImage } from "../utils/imageProxy";

export default function HeroDetails({ hero, onAddToCompare, isSelected }) {
  if (!hero) {
    return (
      <div className="placeholder-card">
        Select a superhero to see details.
      </div>
    );
  }

  const { name, image, powerstats, biography } = hero;

  const statsEntries = Object.entries(powerstats || {});
  const bioEntries = [
    ["Full Name", biography["full-name"]],
    ["Place of Birth", biography["place-of-birth"]],
    ["Publisher", biography["publisher"]],
    ["First Appearance", biography["first-appearance"]],
    ["Alignment", biography["alignment"]],
  ].filter(([, v]) => v);

  return (
    <div className="hero-details">
      <div className="hero-header">
        <img 
        src={getHeroImage(image)} alt={name} className="hero-photo" />
        <div>
          <h2>{name}</h2>
          <button
            className="primary-btn"
            onClick={onAddToCompare}
            disabled={isSelected}
          >
            {isSelected ? "Already in comparison" : "Add to comparison"}
          </button>
        </div>
      </div>

      <div className="hero-sections">
        <div className="hero-section">
          <h3>Biography</h3>
          {bioEntries.length === 0 && <p>No biography info.</p>}
          <div>
            {bioEntries.map(([label, value]) => (
              <div key={label}>
                <strong>{label}:</strong> {value}
              </div>
            ))}
          </div>
        </div>

        <div className="hero-section">
          <h3>Powerstats</h3>
          {statsEntries.length === 0 && <p>No stats available.</p>}
          <div>
            {statsEntries.map(([key, value]) => (
              <div key={key}>
                <strong>{key}:</strong> {value || "N/A"}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
