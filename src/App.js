import logo from "./logo.svg";
import "./App.css";
import React from "react";
import Count from "./Count";
import CurrentWeatherCard from "./CurrentWeatherCard";

function App() {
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
        />
        <button className="search-button">Search</button>
      </div>

      <CurrentWeatherCard />

      {/* <Count /> */}
    </div>
  );
}

export default App;
