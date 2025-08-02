import { useState } from 'react'
import './CitySearch.css'

function CitySearch({ searchQuery, onSearchChange, searchResults, onCitySelect, loading }) {
  const [showResults, setShowResults] = useState(false)

  const handleInputChange = (e) => {
    const value = e.target.value
    onSearchChange(value)
    setShowResults(true)
  }

  const handleCityClick = (cityName) => {
    onCitySelect(cityName)
    setShowResults(false)
  }

  const handleInputFocus = () => {
    if (searchResults.length > 0) {
      setShowResults(true)
    }
  }

  const handleInputBlur = () => {
    setTimeout(() => setShowResults(false), 200)
  }

  return (
    <div className="city-search">
      <div className="search-container">
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search for a city (e.g., Mumbai, Delhi, Bangalore...)"
            value={searchQuery}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            className="search-input"
            disabled={loading}
          />
          <div className="search-icon">🔍</div>
          {loading && <div className="loading-spinner">⏳</div>}
        </div>

        {showResults && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((city, index) => (
              <div
                key={index}
                className="search-result-item"
                onClick={() => handleCityClick(city.name)}
              >
                <div className="city-info">
                  <span className="city-name">{city.name}</span>
                  <span className="city-state">{city.state}</span>
                </div>
                <div className="city-coords">
                  {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
                </div>
              </div>
            ))}
          </div>
        )}

        {showResults && searchQuery && searchResults.length === 0 && (
          <div className="search-results">
            <div className="no-results">
              No cities found matching "{searchQuery}"
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CitySearch