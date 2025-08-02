// Weather codes mapping from Open-Meteo documentation with OpenWeatherMap icons
const weatherCodes = {
  0: { description: 'Clear sky', icon: 'https://openweathermap.org/img/wn/01d@2x.png', emoji: '☀️' },
  1: { description: 'Mainly clear', icon: 'https://openweathermap.org/img/wn/02d@2x.png', emoji: '🌤️' },
  2: { description: 'Partly cloudy', icon: 'https://openweathermap.org/img/wn/03d@2x.png', emoji: '⛅' },
  3: { description: 'Overcast', icon: 'https://openweathermap.org/img/wn/04d@2x.png', emoji: '☁️' },
  45: { description: 'Fog', icon: 'https://openweathermap.org/img/wn/50d@2x.png', emoji: '🌫️' },
  48: { description: 'Depositing rime fog', icon: 'https://openweathermap.org/img/wn/50d@2x.png', emoji: '🌫️' },
  51: { description: 'Light drizzle', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '🌦️' },
  53: { description: 'Moderate drizzle', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '🌦️' },
  55: { description: 'Dense drizzle', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '🌧️' },
  56: { description: 'Light freezing drizzle', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  57: { description: 'Dense freezing drizzle', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  61: { description: 'Slight rain', icon: 'https://openweathermap.org/img/wn/10d@2x.png', emoji: '🌧️' },
  63: { description: 'Moderate rain', icon: 'https://openweathermap.org/img/wn/10d@2x.png', emoji: '🌧️' },
  65: { description: 'Heavy rain', icon: 'https://openweathermap.org/img/wn/10d@2x.png', emoji: '⛈️' },
  66: { description: 'Light freezing rain', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  67: { description: 'Heavy freezing rain', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  71: { description: 'Slight snow fall', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  73: { description: 'Moderate snow fall', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '❄️' },
  75: { description: 'Heavy snow fall', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '❄️' },
  77: { description: 'Snow grains', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '❄️' },
  80: { description: 'Slight rain showers', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '🌦️' },
  81: { description: 'Moderate rain showers', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '🌧️' },
  82: { description: 'Violent rain showers', icon: 'https://openweathermap.org/img/wn/09d@2x.png', emoji: '⛈️' },
  85: { description: 'Slight snow showers', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '🌨️' },
  86: { description: 'Heavy snow showers', icon: 'https://openweathermap.org/img/wn/13d@2x.png', emoji: '❄️' },
  95: { description: 'Thunderstorm', icon: 'https://openweathermap.org/img/wn/11d@2x.png', emoji: '⛈️' },
  96: { description: 'Thunderstorm with slight hail', icon: 'https://openweathermap.org/img/wn/11d@2x.png', emoji: '⛈️' },
  99: { description: 'Thunderstorm with heavy hail', icon: 'https://openweathermap.org/img/wn/11d@2x.png', emoji: '⛈️' }
};

export const getWeatherDescription = (code) => {
  return weatherCodes[code] || { description: 'Unknown', icon: 'https://openweathermap.org/img/wn/01d@2x.png', emoji: '❓' };
};

export const getCurrentWeather = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature&timezone=Asia/Kolkata`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    const current = data.current;
    const weather = getWeatherDescription(current.weather_code);
    
    const res = {
      city: data.name,
      temperature: Math.round(current.temperature_2m),
      feelsLike: Math.round(current.apparent_temperature), 
      humidity: current.relative_humidity_2m,
      windSpeed: Math.round(current.wind_speed_10m),
      description: weather.description,
      icon: weather.icon,
      timestamp: current.time,
      longitude: data.longitude,
      latitude: data.latitude
    };
    return res;    
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

export const getWeatherForecast = async (latitude, longitude, days = 5) => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum&timezone=Asia/Kolkata&forecast_days=${days}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch forecast data');
    }
    
    const data = await response.json();
    const daily = data.daily;
    
    return daily.time.map((date, index) => {
      const weather = getWeatherDescription(daily.weather_code[index]);
      return {
        date,
        maxTemp: Math.round(daily.temperature_2m_max[index]),
        minTemp: Math.round(daily.temperature_2m_min[index]),
        description: weather.description,
        icon: weather.icon,
        precipitation: daily.precipitation_sum[index] || 0
      };
    });
  } catch (error) {
    console.error('Error fetching weather forecast:', error);
    throw error;
  }
};