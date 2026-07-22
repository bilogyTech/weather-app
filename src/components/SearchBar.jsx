import { useState } from "react";

import {
  getWeather,
  getForecast,
  getWeatherByCoords,
  getForecastByCoords,
} from "../services/weatherService";

function SearchBar({
  setWeather,
  setForecast,
}) {
  const [city, setCity] =
    useState("");

  const [listening,
    setListening] =
    useState(false);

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

  async function handleCurrentLocation() {
    navigator.geolocation.getCurrentPosition(
      async (
        position
      ) => {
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
        } catch (
          error
        ) {
          alert(
            error.message
          );
        }
      }
    );
  }

  function startVoiceSearch() {
    const SpeechRecognition =
      window
        .SpeechRecognition ||
      window
        .webkitSpeechRecognition;

    if (
      !SpeechRecognition
    ) {
      alert(
        "Voice search is not supported in this browser."
      );

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang =
      "en-US";

    recognition.interimResults =
      false;

    recognition.maxAlternatives =
      1;

    setListening(
      true
    );

    recognition.start();

    recognition.onresult =
      async (
        event
      ) => {
        const transcript =
          event.results[0][0]
            .transcript;

        setCity(
          transcript
        );

        try {
          const weatherData =
            await getWeather(
              transcript
            );

          const forecastData =
            await getForecast(
              transcript
            );

          setWeather(
            weatherData
          );

          setForecast(
            forecastData.list
          );
        } catch (
          error
        ) {
          alert(
            error.message
          );
        }
      };

    recognition.onend =
      () => {
        setListening(
          false
        );
      };

    recognition.onerror =
      () => {
        setListening(
          false
        );
      };
  }

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) =>
          setCity(
            e.target.value
          )
        }
        onKeyDown={(
          e
        ) => {
          if (
            e.key ===
            "Enter"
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
        🔍 Search
      </button>

      <button
        onClick={
          handleCurrentLocation
        }
      >
        📍 Location
      </button>

      <button
        className="voice-btn"
        onClick={
          startVoiceSearch
        }
      >
        {listening
          ? "🎙️"
          : "🎤"}
      </button>
    </div>
  );
}

export default SearchBar;