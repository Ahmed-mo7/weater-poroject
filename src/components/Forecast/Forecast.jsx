import React from 'react';
import './Forecast.css';

const Forecast = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Group by day to show one forecast per day (around noon)
  const dailyForecast = forecast.list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5);

  return (
    <div className="forecast-container">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-cards">
        {dailyForecast.map((item, index) => {
          const date = new Date(item.dt_txt);
          const day = date.toLocaleDateString('en-US', { weekday: 'short' });
          const temp = Math.round(item.main.temp);
          const icon = item.weather[0].icon;
          const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

          return (
            <div key={index} className="forecast-item">
              <span className="forecast-day">{day}</span>
              <img src={iconUrl} alt="weather icon" className="forecast-icon" />
              <div className="forecast-temp">
                <strong>{temp}°C</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
