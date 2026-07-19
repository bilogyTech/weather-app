import { useState } from "react";

import {
  getWeather,
  getWeatherByCoords,
  getForecast,
  getForecastByCoords,
} from "../services/weatherService";

function SearchBar({
  setWeather,
  setForecast,
}) {
  const [city, setCity] =
    useState("");

  async function handleSearch() {
    if (!city.trim()) {
      alert(
        "Please enter city name"
      );
      return;
    }

    try {
      const weatherData =
        await getWeather(city);

      const forecastData =
        await getForecast(city);

      setWeather(weatherData);

      setForecast(
        forecastData.list
      );
    } catch (error) {
      alert(error.message);
    }
  }

  function handleCurrentLocation() {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat =
            position.coords.latitude;

          const lon =
            position.coords.longitude;

          const weatherData =
            await getWeatherByCoords(
              lat,
              lon
            );

          const forecastData =
            await getForecastByCoords(
              lat,
              lon
            );

          setWeather(
            weatherData
          );

          setForecast(
            forecastData.list
          );
        } catch (error) {
          alert(
            error.message
          );
        }
      }
    );
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) =>
          setCity(
            e.target.value
          )
        }
        onKeyDown={(e) => {
          if (
            e.key === "Enter"
          ) {
            handleSearch();
          }
        }}
      />

      <button
        onClick={
          handleSearch
        }
      >
        Search
      </button>

      <button
        onClick={
          handleCurrentLocation
        }
      >
        📍 Current Location
      </button>
    </div>
  );
}

export default SearchBar;