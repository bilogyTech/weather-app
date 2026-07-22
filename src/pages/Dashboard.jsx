import {
  useState,
  useEffect,
} from "react";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";

import {
  updateWeatherTheme,
} from "../utils/weatherTheme";

function Dashboard() {
  const [weather,
    setWeather] =
    useState(null);

  const [forecast,
    setForecast] =
    useState([]);

  const [currentTime,
    setCurrentTime] =
    useState(new Date());

  useEffect(() => {
    updateWeatherTheme(
      weather
    );
  }, [weather]);

  useEffect(() => {
    const timer =
      setInterval(() => {
        setCurrentTime(
          new Date()
        );
      }, 1000);

    return () =>
      clearInterval(
        timer
      );
  }, []);

  return (
    <div className="dashboard">
      <h1>
        🌤 Weather Dashboard
      </h1>

      <div className="date-time-card">
        <h2>
          {currentTime.toLocaleDateString(
            "en-IN",
            {
              weekday:
                "long",
              year:
                "numeric",
              month:
                "long",
              day:
                "numeric",
            }
          )}
        </h2>

        <h3>
          {currentTime.toLocaleTimeString(
            "en-IN"
          )}
        </h3>
      </div>

      <SearchBar
        setWeather={
          setWeather
        }
        setForecast={
          setForecast
        }
      />

      <div className="dashboard-layout">
        <WeatherCard
          weather={weather}
          forecast={forecast}
        />
      </div>
    </div>
  );
}

export default Dashboard;