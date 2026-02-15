import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);
  const [showRealTimeData, setShowRealTimeData] = useState({ temp: false, precipitation: false, wind: false });

  const API_KEY = 'db5e7ab021ad2423074e9bf06c657ac0'; // Replace with your actual API key
  const baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSearch = async () => {
    if (!city) {
      alert('Please enter a city name');
      return;
    }

    try {
      const response = await axios.get(baseUrl, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric', // Celsius
        },
      });
      setWeather(response.data);
      setError(null);
    } catch (err) {
      setError('City not found');
      setWeather(null);
    }
  };

  const toggleRealTimeData = (dataType) => {
    setShowRealTimeData(prevState => ({
      ...prevState,
      [dataType]: !prevState[dataType],
    }));
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1>Weather App</h1>
        <div className="search-container">
          <input
            type="text"
            value={city}
            onChange={handleChange}
            placeholder="Enter city"
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="weather-details">
              <img
                className="weather-icon"
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}
                alt={weather.weather[0].description}
              />
              <p className="description">{weather.weather[0].description}</p>
              <p
                className="temperature"
                onClick={() => toggleRealTimeData('temp')}
              >
                {weather.main.temp}°C
              </p>

              {showRealTimeData.temp && (
                <div className="real-time-data">
                  <p><strong>Current Temperature:</strong> {weather.main.temp}°C</p>
                  <p><strong>Feels Like:</strong> {weather.main.feels_like}°C</p>
                </div>
              )}

              <p
                className="precipitation"
                onClick={() => toggleRealTimeData('precipitation')}
              >
                Precipitation: {weather.rain ? weather.rain['1h'] : 0} mm
              </p>

              {showRealTimeData.precipitation && (
                <div className="real-time-data">
                  <p><strong>Precipitation (Last 1 hour):</strong> {weather.rain ? weather.rain['1h'] : 0} mm</p>
                </div>
              )}

              <p
                className="wind"
                onClick={() => toggleRealTimeData('wind')}
              >
                Wind Speed: {weather.wind.speed} m/s
              </p>

              {showRealTimeData.wind && (
                <div className="real-time-data">
                  <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
                  <p><strong>Wind Direction:</strong> {weather.wind.deg}°</p>
                </div>
              )}
            </div>
            <div className="additional-info">
              <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
