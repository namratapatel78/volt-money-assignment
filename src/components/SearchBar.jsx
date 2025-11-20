// src/components/SearchBar.jsx
import React from "react";
import { getHeroImage } from "../utils/imageProxy";

export default function SearchBar({
  value,
  onChange,
  results,
  onSelect,
  isLoading,
}) {
  const showDropdown = value.trim().length > 0 && results.length > 0;

  return (
    <div className="search-wrapper">
      <input
        className="search-input"
        placeholder="Search for a superhero..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {isLoading && <div className="search-loader">Searching…</div>}
      {showDropdown && (
        <ul className="search-dropdown">
          {results.map((hero) => (
            <li
              key={hero.id}
              className="search-item"
              onClick={() => onSelect(hero)}
            >
              <div className="search-item-content">
                {hero.image && (
                  <img
                    src={getHeroImage(hero.image)}
                    alt={hero.name}
                    className="search-avatar"
                  />
                )}
                <span>{hero.name}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
