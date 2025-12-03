import React from "react";
import "./App.css";
import sunny from "./icon-sunny.webp";
import drizzle from "./images/icon-drizzle.webp";
import storm from "./images/icon-storm.webp";
import rain from "./images/icon-rain.webp";
import partlyCloudy from "./images/icon-partly-cloudy.webp";
import overcast from "./images/icon-overcast.webp";
import fog from "./images/icon-fog.webp";
import snow from "./images/icon-snow.webp";

function CurrentWeatherCard({ weather }) {
  if (!weather || !weather.main) {
    return (
      <p className="weather-card">
        No weather data available yet... Search for your location above.
      </p>
    );
  }

  const iconMap = {
    Clear: sunny,
    Drizzle: drizzle,
    Thunderstorm: storm,
    Rain: rain,
    Clouds: partlyCloudy,
    Overcast: overcast,
    Fog: fog,
    Snow: snow,
  };

  const weatherType = weather?.weather?.[0]?.main;
  const weatherIcon = iconMap[weatherType] || sunny;

  return (
    <div>
      <div className="weather-card">
        <div className="left-card">
          <div className="top-section">
            <div className="location-container">
              <h2 className="city-name">{weather?.name}</h2>
              <h3 className="date">
                {weather
                  ? new Date(
                      (weather.dt + weather.timezone) * 1000
                    ).toUTCString()
                  : ""}
              </h3>
            </div>
            <div className="temperature-container">
              <img
                src={weatherIcon}
                className="weather-icon"
                alt={weatherType}
              />
              <h1 className="temperature">{Math.round(weather?.main.temp)}°</h1>
            </div>
          </div>
          <div className="bottom-section">
            <div className="condition-container">
              <p>Feels Like</p>
              <h3>{weather.main.feels_like}°</h3>
            </div>
            <div className="condition-container">
              <p>Humidity</p>
              <h3>{weather.main.humidity}%</h3>
            </div>
            <div className="condition-container">
              <p>Wind</p>
              <h3>{weather?.wind.speed}km/h</h3>
            </div>
            <div className="condition-container">
              <p>Precipitation</p>
              <h3>{weather?.rain ? weather.rain["1h"] : 0} mm</h3>
            </div>
          </div>
          <div className="daily-forecast">
            <h4>Daily Forecast</h4>
            <div className="forecast-container">
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt={weatherType} />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
                <div className="forecast-temp">70° / 50°</div>
              </div>
            </div>
          </div>
        </div>
        <div className="right-card">
          <div className="hourly-forecast-container">
            <p>Hourly Forecast</p>
            <select className="day-select">
              <option>Sunday</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
            </select>
          </div>
          <div className="hourly-conditions">
            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>
            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={weatherIcon}
                  className="weather-icon"
                  alt={weatherType}
                />
              </div>
              <p>20°</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeatherCard;
