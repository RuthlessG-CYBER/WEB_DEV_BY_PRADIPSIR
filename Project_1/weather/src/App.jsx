import "./App.css";
import React, { useState } from "react";
import axios from "axios";
import { Oval } from "react-loader-spinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFrown } from "@fortawesome/free-regular-svg-icons";

function App() {
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState({
    loading: false,
    data: {},
    error: false,
  });

  const API_KEY = "1d328792e2072388135d905184a8b0b5";

  const search = async (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      // Input validation
      if (!input.trim()) return;

      if (!API_KEY) {
        console.error("API Key is missing");
        setWeather({ data: {}, loading: false, error: true });
        return;
      }

      setWeather({ ...weather, loading: true });
      setInput("");

      try {
        const url = `https://api.openweathermap.org/data/2.5/weather`;
        const result = await axios.get(url, {
          params: {
            q: input,
            units: "metric",
            appid: API_KEY,
          },
        });

        setWeather({ data: result.data, loading: false, error: false });
      } catch (error) {
        console.error("Error fetching weather data:", error);
        setWeather({ data: {}, loading: false, error: true });
      }
    }
  };

  const formatDate = () => {
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const days = [
      "Sunday", "Monday", "Tuesday", "Wednesday",
      "Thursday", "Friday", "Saturday"
    ];

    const now = new Date();
    const day = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];

    return `${day.toUpperCase()} ${date} ${month}`;
  };

  return (
    <div className="App">
      <h1 className="app-name">Weather App</h1>

      <div className="search-bar">
        <input
          type="text"
          aria-label="City search input"
          placeholder="Enter City"
          className="city-search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={search}
        />
      </div>

      {weather.loading && (
        <div className="loading-spinner">
          <Oval
            height={100}
            width={100}
            color="#000"
            visible={true}
            ariaLabel="Loading..."
            secondaryColor="#4fa94d"
            strokeWidth={2}
          />
        </div>
      )}

      {weather.error && (
        <div className="error-message">
          <FontAwesomeIcon icon={faFrown} size="2x" />
          <span style={{ fontSize: "20px" }}> City not found...</span>
        </div>
      )}

      {weather.data?.main && (
        <div className="weather-info">
          <div className="city-name">
            <h2>
              {weather.data.name}
              <span> {weather.data.sys?.country}</span>
            </h2>
          </div>

          <div className="date">
            <span>{formatDate()}</span>
          </div>

          <div className="icon-temp">
            <img
              src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`}
              alt={weather.data.weather[0].description || "Weather Icon"}
            />
            <span>
              {Math.round(weather.data.main.temp)}
              <sup className="deg">°C</sup>
            </span>
          </div>

          <div className="des-wind">
            <p>{weather.data.weather[0].description.toUpperCase()}</p>
            <p>Wind Speed: {weather.data.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
