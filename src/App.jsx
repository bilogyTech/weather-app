import "./styles/App.css";
import SearchBar from "./components/SearchBar";
import { useState, useEffect } from "react";

function App() {
  const [weather, setWeather] =
    useState(null);

  const [forecast, setForecast] =
    useState([]);

  const [history, setHistory] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "weatherHistory"
        )
      ) || []
    );

  const [currentTime, setCurrentTime] =
    useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date()
      );
    }, 1000);

    return () =>
      clearInterval(timer);
  }, []);

  let backgroundClass = "";

  if (weather) {
    const condition =
      weather.weather[0].main;

    switch (condition) {
      case "Clear":
        backgroundClass =
          "clear";
        break;

      case "Clouds":
        backgroundClass =
          "clouds";
        break;

      case "Rain":
      case "Drizzle":
        backgroundClass =
          "rain";
        break;

      case "Thunderstorm":
        backgroundClass =
          "thunderstorm";
        break;

      case "Snow":
        backgroundClass =
          "snow";
        break;

      case "Mist":
      case "Fog":
      case "Haze":
        backgroundClass =
          "mist";
        break;

      default:
        backgroundClass = "";
    }
  }

  return (
    <div
      className={`app ${backgroundClass}`}
    >
      <h1>
        Weather App 🌤️
      </h1>

      <div className="date-time">
        <h3>
          {currentTime.toLocaleDateString(
            "en-US",
            {
              weekday:
                "long",
              year:
                "numeric",
              month:
                "long",
              day: "numeric",
            }
          )}
        </h3>

        <h2>
          {currentTime.toLocaleTimeString(
            [],
            {
              hour:
                "2-digit",
              minute:
                "2-digit",
              second:
                "2-digit",
            }
          )}
        </h2>
      </div>

      <SearchBar
        setWeather={
          setWeather
        }
        setForecast={
          setForecast
        }
        history={history}
        setHistory={
          setHistory
        }
      />

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="Weather Icon"
          />

          <h1>
            {Math.round(
              weather.main.temp
            )}
            °C
          </h1>

          <p
            style={{
              textTransform:
                "capitalize",
            }}
          >
            {
              weather.weather[0]
                .description
            }
          </p>

          <p>
            Feels Like:{" "}
            {Math.round(
              weather.main
                .feels_like
            )}
            °C
          </p>

          <p>
            Humidity:{" "}
            {
              weather.main
                .humidity
            }
            %
          </p>

          <p>
            Pressure:{" "}
            {
              weather.main
                .pressure
            }{" "}
            hPa
          </p>

          <p>
            Visibility:{" "}
            {(
              weather.visibility /
              1000
            ).toFixed(1)}{" "}
            km
          </p>

          <p>
            Wind:{" "}
            {
              weather.wind.speed
            }{" "}
            m/s
          </p>

          <p>
            Sunrise:{" "}
            {new Date(
              weather.sys
                .sunrise *
                1000
            ).toLocaleTimeString(
              [],
              {
                hour:
                  "2-digit",
                minute:
                  "2-digit",
              }
            )}
          </p>

          <p>
            Sunset:{" "}
            {new Date(
              weather.sys
                .sunset *
                1000
            ).toLocaleTimeString(
              [],
              {
                hour:
                  "2-digit",
                minute:
                  "2-digit",
              }
            )}
          </p>
        </div>
      )}

      {forecast.length >
        0 && (
        <div className="forecast">
          <h2>
            5-Day Forecast
          </h2>

          <div className="forecast-container">
            {forecast
              .filter(
                (
                  item
                ) =>
                  item.dt_txt.includes(
                    "12:00:00"
                  )
              )
              .map(
                (
                  item
                ) => (
                  <div
                    key={
                      item.dt
                    }
                    className="forecast-card"
                  >
                    <h3>
                      {new Date(
                        item.dt_txt
                      ).toLocaleDateString(
                        "en-US",
                        {
                          weekday:
                            "short",
                        }
                      )}
                    </h3>

                    <img
                      src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                      alt=""
                    />

                    <p>
                      {Math.round(
                        item
                          .main
                          .temp
                      )}
                      °C
                    </p>

                    <p>
                      {
                        item
                          .weather[0]
                          .main
                      }
                    </p>
                  </div>
                )
              )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;