import React, { useMemo, useState } from "react";
import { getHeroImage } from "../utils/imageProxy";

const STAT_KEYS = [
  "intelligence",
  "strength",
  "speed",
  "durability",
  "power",
  "combat",
];

export default function ComparisonTable({ heroes, onClose }) {
  const [hoveredStat, setHoveredStat] = useState(null);

  const maxByStat = useMemo(() => {
    const result = {};
    STAT_KEYS.forEach((stat) => {
      let max = -1;
      heroes.forEach((hero) => {
        const raw = hero.powerstats?.[stat];
        const value = parseInt(raw, 10);
        if (!isNaN(value) && value > max) {
          max = value;
        }
      });
      result[stat] = max;
    });
    return result;
  }, [heroes]);

  const columns = heroes.length + 1;
  return (
    <div className="comparison-overlay">
      <div className="comparison-card">
        <div className="comparison-header">
          <h2>Superhero Comparison</h2>
          <button className="secondary-btn" onClick={onClose}>
            Close & Reset
          </button>
        </div>

        <div
          className="comparison-grid"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
        >
          <div className="comparison-cell comparison-label-cell">
            Power
          </div>
          {heroes.map((hero) => (
            <div key={hero.id} className="comparison-cell comparison-hero-header">
              <img
                src={getHeroImage(hero.image)}
                alt={hero.name}
                className="comparison-hero-photo"
              />
              <div className="comparison-hero-name">{hero.name}</div>
            </div>
          ))}

          {STAT_KEYS.map((statKey) => (
            <React.Fragment key={statKey}>
              <div
                className="comparison-cell comparison-label-cell"
                onMouseEnter={() => setHoveredStat(statKey)}
                onMouseLeave={() => setHoveredStat(null)}
              >
                {statKey}
              </div>
              {heroes.map((hero) => {
                const raw = hero.powerstats?.[statKey];
                const value = parseInt(raw, 10);
                const num = isNaN(value) ? null : value;
                const isBest =
                  hoveredStat === statKey &&
                  num !== null &&
                  num === maxByStat[statKey] &&
                  maxByStat[statKey] !== -1;

                return (
                  <div
                    key={hero.id + statKey}
                    className={
                      "comparison-cell" + (isBest ? " comparison-cell-highlight" : "")
                    }
                  >
                    {num !== null ? num : "N/A"}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
