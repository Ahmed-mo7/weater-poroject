import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import Forecast from './components/Forecast/Forecast';
import './App.css';

// Valid OpenWeatherMap API key for testing
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; 

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast(null);

    try {
      // Fetch current weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      
      if (!weatherRes.ok) {
        if (weatherRes.status === 401) {
             throw new Error('Invalid API Key. Please provide a valid OpenWeatherMap API key in App.jsx.');
        }
        throw new Error('City not found. Please try again.');
      }
      
      const weatherData = await weatherRes.json();
      setWeather(weatherData);

      // Fetch forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      
      if (forecastRes.ok) {
        const forecastData = await forecastRes.json();
        setForecast(forecastData);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData('Cairo');
  }, []);

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">WeatherNow</h1>
        <SearchBar onSearch={fetchWeatherData} />
        
        {loading && (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loading-text">Fetching latest weather data...</p>
          </div>
        )}
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && weather && (
          <div className="weather-content fade-in">
            <WeatherCard weather={weather} />
            <Forecast forecast={forecast} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
