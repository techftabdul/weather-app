import logo from "./logo.svg";
import "./App.css";
import React from "react";
import CurrentWeatherCard from "./CurrentWeatherCard";
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchWeatherData(apiUrl) {
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      // console.log(data);
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const apiKey = "f4cc5c91e2426f18e83e080ffb4b057c";
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found. Please try again.");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (error) {
      setError("An error occurred while fetching the data.");
    }

    setLoading(false);
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <select name="units" id="units" className="units-dropdown">
          <option>⚙️ Select Units</option>
          <option>Fahrenheit</option>
          <option>Celsius</option>
        </select>
      </header>
      <h1 className="Header">How's the sky looking today ?</h1>
      <div className="search-container">
        <input
          type="text"
          className="search-bar"
          placeholder="🔍 Search City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error-message">{error}</p>}

      <CurrentWeatherCard weather={weather} />

      {/* <Count /> */}
    </div>
  );
}

export default App;
