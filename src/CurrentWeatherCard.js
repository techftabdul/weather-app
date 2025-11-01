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

function CurrentWeatherCard() {
  return (
    <div>
      <div className="weather-card">
        <div className="left-card">
          <div className="top-section">
            <div className="location-container">
              <h2 className="city-name">City Name</h2>
              <h3 className="date">Date</h3>
            </div>
            <div className="temperature-container">
              <img src={sunny} className="weather-icon" alt="weather icon" />
              <h1 className="temperature">72°</h1>
            </div>
          </div>
          <div className="bottom-section">
            <div className="condition-container">
              <p>Feels Like</p>
              <h3>70°</h3>
            </div>
            <div className="condition-container">
              <p>Humidity</p>
              <h3>70%</h3>
            </div>
            <div className="condition-container">
              <p>Wind</p>
              <h3>10km/h</h3>
            </div>
            <div className="condition-container">
              <p>Precipitation</p>
              <h3>70mm</h3>
            </div>
          </div>
          <div className="daily-forecast">
            <h4>Daily Forecast</h4>
            <div className="forecast-container">
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
                <div className="forecast-temp">70° / 50°</div>
              </div>
              <div className="forecast-day-container">
                <p>Mon</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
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
                  src={drizzle}
                  className="weather-icon"
                  alt="weather icon"
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img src={storm} className="weather-icon" alt="weather icon" />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img src={rain} className="weather-icon" alt="weather icon" />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img src={fog} className="weather-icon" alt="weather icon" />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img src={snow} className="weather-icon" alt="weather icon" />
              </div>
              <p>20°</p>
            </div>
            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={overcast}
                  className="weather-icon"
                  alt="weather icon"
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img
                  src={partlyCloudy}
                  className="weather-icon"
                  alt="weather icon"
                />
              </div>
              <p>20°</p>
            </div>

            <div className="hourly-condition-container">
              <div className="span-container">
                <p>1 PM</p>
                <img src={sunny} className="weather-icon" alt="weather icon" />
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
