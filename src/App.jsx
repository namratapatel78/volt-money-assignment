import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import { searchHeroes } from "./api";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import SearchBar from "./components/SearchBar";
import HeroDetails from "./components/HeroDetails";
import ComparisonTable from "./components/ComparisionTable";

function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 400);

  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [activeHero, setActiveHero] = useState(null);
  const [selectedHeroes, setSelectedHeroes] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const abortRef = useRef(null);
  const skipSearchRef = useRef(false);

  useEffect(() => {
    if (skipSearchRef.current) {
      skipSearchRef.current = false;
      return;
    }
    const term = debouncedQuery.trim();
    if (term.length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setIsSearching(true);

    searchHeroes(term, controller.signal)
      .then((heroes) => {
        setResults(heroes);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error(err);
        setResults([]);
      })
      .finally(() => {
        setIsSearching(false);
      });

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  const handleSelectHeroFromSearch = (hero) => {
    setActiveHero(hero);
    skipSearchRef.current = true;
    setQuery(hero.name);
    setResults([]);
  };

  const handleAddToCompare = () => {
    if (!activeHero) return;
    const exists = selectedHeroes.some((h) => h.id === activeHero.id);
    if (exists || selectedHeroes.length >= 5) return;
    setSelectedHeroes([...selectedHeroes, activeHero]);
  };

  const handleOpenComparison = () => {
    if (selectedHeroes.length >= 2) {
      setShowComparison(true);
    }
  };

  const handleReset = () => {
    setQuery("");
    setResults([]);
    setActiveHero(null);
    setSelectedHeroes([]);
    setShowComparison(false);
  };

  const isCurrentSelected =
    !!activeHero && selectedHeroes.some((h) => h.id === activeHero.id);

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Superhero Explorer</h1>
        <p className="app-subtitle">
          Search and compare up to 5 superheroes.
        </p>
      </header>

      <main className="app-main">
        <section className="search-section">
          <SearchBar
            value={query}
            onChange={setQuery}
            results={results}
            onSelect={handleSelectHeroFromSearch}
            isLoading={isSearching}
          />
        </section>

        <section className="controls-section">
          <div className="selected-chip-container">
            {selectedHeroes.map((hero) => (
              <span key={hero.id} className="selected-chip">
                {hero.name}
              </span>
            ))}
          </div>

          <button
            className="primary-btn"
            onClick={handleOpenComparison}
            disabled={selectedHeroes.length < 2}
          >
            Compare ({selectedHeroes.length}/5)
          </button>
        </section>

        <section className="content-section">
          <HeroDetails
            hero={activeHero}
            onAddToCompare={handleAddToCompare}
            isSelected={isCurrentSelected}
          />
        </section>
      </main>

      {showComparison && (
        <ComparisonTable heroes={selectedHeroes} onClose={handleReset} />
      )}
    </div>
  );
}

export default App;
