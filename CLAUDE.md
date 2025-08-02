# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Vite and hot module replacement
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Architecture

This is a React weather finder application built with Vite. The app allows users to search for weather information for Indian cities.

### Core Structure

- **Frontend Framework**: React 19.1.0 with Vite as the build tool
- **Styling**: CSS modules with App.css and index.css
- **API Integration**: Open-Meteo weather API for weather data
- **Data Source**: Pre-defined list of 94+ Indian cities with coordinates

### Key Components

- `src/App.jsx` - Main application component (currently showing default Vite template)
- `src/services/weatherApi.js` - Weather API integration with Open-Meteo
  - `getCurrentWeather()` - Fetches current weather data for given coordinates
  - `getWeatherForecast()` - Fetches multi-day forecast (default 5 days)
  - `getWeatherDescription()` - Maps weather codes to descriptions and emojis
- `src/services/indianCities.js` - City data management
  - Contains array of 94+ Indian cities with coordinates
  - `searchCities()` - Filters cities by name or state
  - `getCityByName()` - Finds specific city by name

### Weather API Integration

The app uses Open-Meteo API (https://api.open-meteo.com/v1/forecast) with:
- Current weather: temperature, humidity, wind speed, weather code, feels-like temperature
- Forecast: daily max/min temperatures, weather codes, precipitation
- Timezone: Asia/Kolkata
- Weather codes mapped to 30+ conditions with emoji icons

### Development Notes

- Uses ES modules (`"type": "module"` in package.json)
- ESLint configured with React-specific rules
- No TypeScript currently configured (but devDependencies suggest future TypeScript support)
- No test framework currently set up