import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { name, main, weather: weatherDetails } = weather;
  const temp = Math.round(main.temp);
  const description = weatherDetails[0].description;
  const icon = weatherDetails[0].icon;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;

  return (
    <div className="weather-card">
      <h2 className="city-name">{name}</h2>
      <div className="weather-info">
        <img src={iconUrl} alt={description} className="weather-icon" />
        <div className="temperature">{temp}°C</div>
      </div>
      <p className="description">{description}</p>
      
      <div className="details">
        <div className="detail-item">
          <span>Humidity</span>
          <strong>{main.humidity}%</strong>
        </div>
        <div className="detail-item">
          <span>Feels Like</span>
          <strong>{Math.round(main.feels_like)}°C</strong>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
