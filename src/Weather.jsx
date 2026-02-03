import { useState } from "react";
import "./Weather.css";

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(false);

  const api = {
    key: "62b518167445c98fd3ac1768d1ff867c",
    base: "https://api.openweathermap.org/data/2.5/weather",
  };

  const getWeather = () => {
    if (!search) return;

    fetch(`${api.base}?q=${search}&appid=${api.key}&units=metric`)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === "404") {
          setError(true);
          setWeather(null);
        } else {
          setWeather(data);
          setError(false);
        }
        setSearch("");
      })
      .catch((err) => console.log(err));
  };

  // 🌈 Background class based on weather
  const getBgClass = () => {
    if (!weather) return "clear";
    const main = weather.weather[0].main;

    if (main === "Rain") return "rain";
    if (main === "Clouds") return "cloudy";
    if (main === "Clear") return "clear";
    return "clear";
  };

  return (
    <div className={`weather-app ${getBgClass()}`}>
      {/* ☁️ Clouds */}
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>

      {/* 🌧 Rain */}
      {weather && weather.weather[0].main === "Rain" && (
        <div className="rain">
          {Array.from({ length: 80 }).map((_, i) => (
            <span key={i}></span>
          ))}
        </div>
      )}

      {/* 🔍 Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">City not found ❌</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <h1>{Math.round(weather.main.temp)}°C</h1>
          <p>{weather.weather[0].main}</p>

          <div className="details">
            <span>Humidity: {weather.main.humidity}%</span>
            <span>Wind: {weather.wind.speed} km/h</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
