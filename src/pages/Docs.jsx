import './Docs.css'

function Docs() {
  return (
    <div className="docs">
      <div className="docs-container">
        <div className="docs-header">
          <h1>📚 API Documentation</h1>
          <p>Complete guide to Weather Finder APIs and services</p>
        </div>
        
        <div className="docs-content">
          <div className="docs-nav">
            <h3>Quick Navigation</h3>
            <ul>
              <li><a href="#overview">Overview</a></li>
              <li><a href="#weather-api">Weather API</a></li>
              <li><a href="#cities-api">Cities API</a></li>
              <li><a href="#examples">Code Examples</a></li>
              <li><a href="#error-handling">Error Handling</a></li>
            </ul>
          </div>

          <section id="overview" className="docs-section">
            <h2>🌤️ Overview</h2>
            <p>The Weather Finder API provides access to current weather data and forecasts for 94+ Indian cities. Our service integrates with Open-Meteo API to deliver accurate, real-time weather information.</p>
            
            <div className="feature-grid">
              <div className="api-feature">
                <h4>Current Weather</h4>
                <p>Real-time temperature, humidity, wind speed, and conditions</p>
              </div>
              <div className="api-feature">
                <h4>5-Day Forecast</h4>
                <p>Daily weather predictions with min/max temperatures</p>
              </div>
              <div className="api-feature">
                <h4>City Search</h4>
                <p>Search and filter cities by name or state across India</p>
              </div>
              <div className="api-feature">
                <h4>Weather Icons</h4>
                <p>Professional weather condition icons from OpenWeatherMap</p>
              </div>
            </div>
          </section>

          <section id="weather-api" className="docs-section">
            <h2>🌡️ Weather API</h2>
            
            <div className="api-endpoint">
              <h3>Get Current Weather</h3>
              <div className="endpoint-signature">
                <code>getCurrentWeather(latitude: number, longitude: number): Promise&lt;WeatherData&gt;</code>
              </div>
              
              <h4>Parameters</h4>
              <table className="params-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>latitude</code></td>
                    <td>number</td>
                    <td>Latitude coordinate</td>
                    <td>19.0760</td>
                  </tr>
                  <tr>
                    <td><code>longitude</code></td>
                    <td>number</td>
                    <td>Longitude coordinate</td>
                    <td>72.8777</td>
                  </tr>
                </tbody>
              </table>

              <h4>Response</h4>
              <div className="code-block">
                <pre>{`{
  "temperature": 28,
  "feelsLike": 32,
  "humidity": 65,
  "windSpeed": 12,
  "description": "Partly cloudy",
  "icon": "https://openweathermap.org/img/wn/03d@2x.png",
  "emoji": "⛅",
  "timestamp": "2024-01-15T14:30:00+05:30",
  "latitude": 19.0760,
  "longitude": 72.8777
}`}</pre>
              </div>
            </div>

            <div className="api-endpoint">
              <h3>Get Weather Forecast</h3>
              <div className="endpoint-signature">
                <code>getWeatherForecast(latitude: number, longitude: number, days?: number): Promise&lt;ForecastData[]&gt;</code>
              </div>
              
              <h4>Parameters</h4>
              <table className="params-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Default</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>latitude</code></td>
                    <td>number</td>
                    <td>Latitude coordinate</td>
                    <td>-</td>
                  </tr>
                  <tr>
                    <td><code>longitude</code></td>
                    <td>number</td>
                    <td>Longitude coordinate</td>
                    <td>-</td>
                  </tr>
                  <tr>
                    <td><code>days</code></td>
                    <td>number</td>
                    <td>Number of forecast days</td>
                    <td>5</td>
                  </tr>
                </tbody>
              </table>

              <h4>Response</h4>
              <div className="code-block">
                <pre>{`[
  {
    "date": "2024-01-15",
    "maxTemp": 30,
    "minTemp": 22,
    "description": "Light rain",
    "icon": "https://openweathermap.org/img/wn/10d@2x.png",
    "emoji": "🌧️",
    "precipitation": 2.5
  }
]`}</pre>
              </div>
            </div>
          </section>

          <section id="cities-api" className="docs-section">
            <h2>🏙️ Cities API</h2>
            
            <div className="api-endpoint">
              <h3>Search Cities</h3>
              <div className="endpoint-signature">
                <code>searchCities(query: string): CityData[]</code>
              </div>
              
              <h4>Parameters</h4>
              <table className="params-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>query</code></td>
                    <td>string</td>
                    <td>City name or state to search</td>
                    <td>"Mumbai" or "Maharashtra"</td>
                  </tr>
                </tbody>
              </table>

              <h4>Response</h4>
              <div className="code-block">
                <pre>{`[
  {
    "name": "Mumbai",
    "state": "Maharashtra",
    "latitude": 19.0760,
    "longitude": 72.8777
  }
]`}</pre>
              </div>
            </div>

            <div className="api-endpoint">
              <h3>Get City by Name</h3>
              <div className="endpoint-signature">
                <code>getCityByName(name: string): CityData | undefined</code>
              </div>
              
              <p>Returns a single city that exactly matches the provided name.</p>
            </div>
          </section>

          <section id="examples" className="docs-section">
            <h2>💻 Code Examples</h2>
            
            <div className="example-block">
              <h3>Basic Weather Lookup</h3>
              <div className="code-block">
                <pre>{`import { getCityByName } from './services/indianCities';
import { getCurrentWeather } from './services/weatherApi';

// Get weather for Mumbai
const city = getCityByName('Mumbai');
if (city) {
  const weather = await getCurrentWeather(city.latitude, city.longitude);
  console.log(\`Temperature in \${city.name}: \${weather.temperature}°C\`);
}`}</pre>
              </div>
            </div>

            <div className="example-block">
              <h3>Search and Forecast</h3>
              <div className="code-block">
                <pre>{`import { searchCities } from './services/indianCities';
import { getWeatherForecast } from './services/weatherApi';

// Search for cities and get forecast
const cities = searchCities('Delhi');
if (cities.length > 0) {
  const forecast = await getWeatherForecast(
    cities[0].latitude, 
    cities[0].longitude, 
    7
  );
  forecast.forEach(day => {
    console.log(\`\${day.date}: \${day.maxTemp}°C - \${day.description}\`);
  });
}`}</pre>
              </div>
            </div>
          </section>

          <section id="error-handling" className="docs-section">
            <h2>⚠️ Error Handling</h2>
            
            <div className="error-info">
              <h3>Common Errors</h3>
              <ul>
                <li><strong>Network Error:</strong> Failed to fetch weather data from Open-Meteo API</li>
                <li><strong>City Not Found:</strong> getCityByName returns undefined for invalid city names</li>
                <li><strong>Invalid Coordinates:</strong> API may fail with invalid latitude/longitude values</li>
              </ul>

              <h3>Best Practices</h3>
              <div className="code-block">
                <pre>{`try {
  const weather = await getCurrentWeather(lat, lng);
  // Handle success
} catch (error) {
  console.error('Weather fetch failed:', error.message);
  // Show fallback UI or retry logic
}`}</pre>
              </div>
            </div>
          </section>

          <div className="docs-footer">
            <p>Built with ❤️ using Open-Meteo API and OpenWeatherMap icons</p>
            <p>Data source: <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Docs