import React, { useState } from "react";
import axios from "axios";
import UniversityCard from "./components/UniversityCard.jsx";
import "./App.css";
const API_BASE = "http://localhost:5000/api";
const App = () => {
  const [country, setCountry] = useState("");
  const [stateProvince, setStateProvince] = useState("ALL");
  const [universities, setUniversities] = useState([]);
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSearch = async () => {
    if (!country.trim()) {
      setError("Please enter a country name.");
      return;
    }
    setError("");
    setLoading(true);
    setUniversities([]);
    setStates([]);
    setStateProvince("ALL");
    try {
      const uniRes = await axios.get(
        `${API_BASE}/universities?country=${encodeURIComponent(
          country.trim()
        )}`
      );
      setUniversities(uniRes.data);
      const stateRes = await axios.get(
        `${API_BASE}/states?country=${encodeURIComponent(country.trim())}`
      );
      setStates(stateRes.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch universities. Please check backend/API.");
    } finally {
      setLoading(false);
    }
  };
  const handleStateChange = async (e) => {
    const selected = e.target.value;
    setStateProvince(selected);
    if (!country.trim()) return;
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append("country", country.trim());
      if (selected !== "ALL") {
        params.append("stateProvince", selected);
      }
      const res = await axios.get(
        `${API_BASE}/universities?${params.toString()}`
      );
      setUniversities(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to filter universities.");
    } finally {
      setLoading(false);
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div className="app-root">
      <div className="app-shell">
        {}
        <header className="app-header">
          <div>
            <h1 className="app-title">Global University Explorer</h1>
            <p className="app-subtitle">
              Search universities by country and refine them by state or province.
            </p>
          </div>
          <span className="app-badge">Placement Task · 2026</span>
        </header>
        {}
        <section className="search-section">
          <div className="search-row">
            <div className="field-group">
              <label htmlFor="country-input" className="field-label">
                Country
              </label>
              <div className="field-input-wrapper">
                <span className="field-icon">🌍</span>
                <input
                  id="country-input"
                  type="text"
                  placeholder="Try India, Canada, United States..."
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="field-input"
                />
              </div>
            </div>
            <button
              onClick={handleSearch}
              className="primary-btn"
              type="button"
            >
              🔎 Search
            </button>
          </div>
          {states.length > 0 && (
            <div className="filter-row">
              <div className="field-group">
                <label htmlFor="state-select" className="field-label">
                  State / Province
                </label>
                <select
                  id="state-select"
                  value={stateProvince}
                  onChange={handleStateChange}
                  className="field-select"
                >
                  <option value="ALL">All regions</option>
                  {states.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="results-meta">
                <span className="meta-pill">
                  {country
                    ? `Country: ${country.trim()}`
                    : "No country selected"}
                </span>
                <span className="meta-pill">
                  {universities.length
                    ? `Showing ${universities.length} universities`
                    : "No results yet"}
                </span>
              </div>
            </div>
          )}
        </section>
        {}
        {error && <div className="alert alert-error">{error}</div>}
        {loading && <div className="alert alert-loading">Loading results…</div>}
        {}
        <main className="results-section">
          {!loading && !error && universities.length === 0 && (
            <div className="empty-state">
              <h2>No universities to show yet</h2>
              <p>
                Start by entering a country name above. You can refine further
                using the state / province filter when available.
              </p>
            </div>
          )}
          {!loading && universities.length > 0 && (
            <div className="cards-grid">
              {universities.map((u) => (
                <UniversityCard
                  key={u._id || `${u.name}-${u.webPages?.[0] || ""}`}
                  university={u}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
export default App;