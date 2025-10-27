import React, { useState } from 'react';
import axios from 'axios';

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState<string>('');
  const [weatherData, setWeatherData] = useState<any>(null);

  const getWeatherData = async () => {
    if (!city) {
      alert("Please enter a city name!");
      return;
    }

    try {
      // Make the API request
      const response = await axios.get(`https://wttr.in/${city}?format=j1`);

      // Log the entire response to inspect its structure
      console.log(response.data);

      // Check if the API returned data and assign it to state
      if (response.data && response.data.current_condition && response.data.current_condition[0]) {
        setWeatherData(response.data);
      } else {
        alert("Weather data not found for this city.");
        setWeatherData(null);
      }
    } catch (error) {
      console.error("Error fetching weather data", error);
      alert("Failed to fetch weather data.");
    }
  };

  return (
    <div>
      <h1>Weather App</h1>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter City"
      />
      <button onClick={getWeatherData}>Get Weather</button>

      {weatherData && weatherData.current_condition && weatherData.current_condition[0] ? (
        <div>
          <p>
            Temperature: {weatherData.current_condition[0].temp_C ? weatherData.current_condition[0].temp_C : 'No temperature data'}
            °C
          </p>
          <p>
            Condition:{" "}
            {weatherData.current_condition[0].weatherDesc &&
            weatherData.current_condition[0].weatherDesc[0]
              ? weatherData.current_condition[0].weatherDesc[0].value
              : "No weather description available"}
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default WeatherApp;
