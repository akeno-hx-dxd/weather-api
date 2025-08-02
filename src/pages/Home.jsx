import { useState, useEffect } from 'react'
import { searchCities, getCityByName } from '../services/indianCities'
import { getCurrentWeather, getWeatherForecast } from '../services/weatherApi'
import CitySearch from '../components/CitySearch'
import WeatherCard from '../components/WeatherCard'
import WeatherForecast from '../components/WeatherForecast'
import searchIcon from '../assets/image-search.svg'
import './Home.css'

function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedCity, setSelectedCity] = useState(null)
  const [currentWeather, setCurrentWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (searchQuery.trim()) {
      const results = searchCities(searchQuery)
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const handleCitySelect = async (cityName) => {
    setLoading(true)
    setError(null)
    
    try {
      const city = getCityByName(cityName)
      if (!city) {
        throw new Error('City not found')
      }

      setSelectedCity(city)
      
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city.latitude, city.longitude),
        getWeatherForecast(city.latitude, city.longitude, 5)
      ])
      
      setCurrentWeather(weatherData)
      setForecast(forecastData)
      setSearchQuery('')
      setSearchResults([])
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.')
      console.error('Error fetching weather:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home">
      <div className="home-container">
        <div className="hero-section">
          <div className="hero-title">
            <img src={searchIcon} alt="Search" className="hero-search-icon" />
            <h1>Find Weather Information</h1>
          </div>
          <p>Search for weather information across 94+ Indian cities</p>
          
          <CitySearch
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchResults={searchResults}
            onCitySelect={handleCitySelect}
            loading={loading}
          />
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {currentWeather && selectedCity && (
          <div className="weather-section">
            <WeatherCard 
              city={selectedCity}
              weather={currentWeather}
            />
            
            {forecast && (
              <WeatherForecast forecast={forecast} />
            )}
          </div>
        )}

        {!selectedCity && !loading && (
          <div className="welcome-section">
            <div className="features">
              <div className="feature">
                <div className="feature-icon">
                  <img 
                    src="https://openweathermap.org/img/wn/01d@2x.png" 
                    alt="Search" 
                    className="feature-icon-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="feature-icon-fallback" style={{display: 'none'}}>🔍</span>
                </div>
                <h3>Smart Search</h3>
                <p>Search by city name or state across India</p>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <img 
                    src="https://openweathermap.org/img/wn/02d@2x.png" 
                    alt="Current Weather" 
                    className="feature-icon-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="feature-icon-fallback" style={{display: 'none'}}>🌡️</span>
                </div>
                <h3>Current Weather</h3>
                <p>Get real-time weather data including temperature, humidity, and wind speed</p>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <img 
                    src="https://openweathermap.org/img/wn/10d@2x.png" 
                    alt="Forecast" 
                    className="feature-icon-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="feature-icon-fallback" style={{display: 'none'}}>📅</span>
                </div>
                <h3>5-Day Forecast</h3>
                <p>Plan ahead with detailed weather forecasts</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home