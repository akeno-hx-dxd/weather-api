import './WeatherCard.css'

function WeatherCard({ city, weather }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="city-info">
          <div className="city-name-container">
            <img 
              src="https://openweathermap.org/img/wn/02d@4x.png" 
              alt="Location" 
              className="location-icon"
              onError={(e) => {
                e.target.innerHTML = '📍';
                e.target.style.fontSize = '1.2rem';
              }}
            />
            <h2 className="city-name">{city.name}</h2>
          </div>
          <p className="city-state">{city.state}</p>
          <div className="coordinates">
            <img 
              src="https://openweathermap.org/img/wn/01d@2x.png" 
              alt="Coordinates" 
              className="coord-icon"
              onError={(e) => {
                e.target.innerHTML = '📍';
                e.target.style.fontSize = '0.9rem';
              }}
            />
            <span>{city.latitude.toFixed(4)}°, {city.longitude.toFixed(4)}°</span>
          </div>
        </div>
        <div className="weather-icon-large">
          <img 
            src={weather.icon} 
            alt={weather.description}
            className="weather-icon-img"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <span className="weather-icon-fallback" style={{display: 'none'}}>
            {weather.emoji || '🌤️'}
          </span>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="main-temp">{weather.temperature}°C</div>
          <div className="feels-like">Feels like {weather.feelsLike}°C</div>
          <div className="weather-description">{weather.description}</div>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <div className="detail-icon">
              <img 
                src="https://openweathermap.org/img/wn/09d@2x.png" 
                alt="Humidity" 
                className="detail-icon-img"
                onError={(e) => {
                  e.target.innerHTML = '💧';
                  e.target.style.fontSize = '1.5rem';
                }}
              />
            </div>
            <div className="detail-info">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{weather.humidity}%</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <img 
                src="https://openweathermap.org/img/wn/50d@2x.png" 
                alt="Wind" 
                className="detail-icon-img"
                onError={(e) => {
                  e.target.innerHTML = '💨';
                  e.target.style.fontSize = '1.5rem';
                }}
              />
            </div>
            <div className="detail-info">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{weather.windSpeed} km/h</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <img 
                src="https://openweathermap.org/img/wn/01d@2x.png" 
                alt="Time" 
                className="detail-icon-img"
                onError={(e) => {
                  e.target.innerHTML = '🕐';
                  e.target.style.fontSize = '1.5rem';
                }}
              />
            </div>
            <div className="detail-info">
              <span className="detail-label">Last Updated</span>
              <span className="detail-value">{formatTime(weather.timestamp)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard