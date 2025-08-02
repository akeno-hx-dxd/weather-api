import './WeatherForecast.css'

function WeatherForecast({ forecast }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    } else {
      return date.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      })
    }
  }

  return (
    <div className="weather-forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.map((day, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-date">
              {formatDate(day.date)}
            </div>
            
            <div className="forecast-icon">
              <img 
                src={day.icon} 
                alt={day.description}
                className="forecast-icon-img"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <span className="forecast-icon-fallback" style={{display: 'none'}}>
                {day.emoji || '🌤️'}
              </span>
            </div>
            
            <div className="forecast-temps">
              <span className="temp-high">{day.maxTemp}°</span>
              <span className="temp-low">{day.minTemp}°</span>
            </div>
            
            <div className="forecast-description">
              {day.description}
            </div>
            
            {day.precipitation > 0 && (
              <div className="forecast-precipitation">
                <span className="precip-icon">🌧️</span>
                <span className="precip-amount">{day.precipitation}mm</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeatherForecast