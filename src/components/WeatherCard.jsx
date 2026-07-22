function WeatherCard({
  weather,
  forecast,
}) {
  if (!weather)
    return null;

  return (
    <>
      <div className="weather-card">
        <div className="weather-top">
          <div>
            <h2>
              {weather.name}
            </h2>

            <p>
              {
                weather.weather[0]
                  .description
              }
            </p>
          </div>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          />
        </div>

        <h1>
          {Math.round(
            weather.main.temp
          )}
          °
        </h1>

        <div className="stats">
          <div className="stat-card">
            <h3>
              💧 Humidity
            </h3>

            <span>
              {
                weather.main
                  .humidity
              }
              %
            </span>
          </div>

          <div className="stat-card">
            <h3>
              💨 Wind
            </h3>

            <span>
              {
                weather.wind
                  .speed
              }
              m/s
            </span>
          </div>
        </div>
      </div>

      <div className="forecast">
        <h2>
          Forecast
        </h2>

        <div className="forecast-container">
          {forecast
            ?.filter(
              (_, i) =>
                i % 8 ===
                0
            )
            .map(
              (
                item
              ) => (
                <div
                  className="forecast-card"
                  key={
                    item.dt
                  }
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
                  />

                  <h2>
                    {Math.round(
                      item
                        .main
                        .temp
                    )}
                    °
                  </h2>
                </div>
              )
            )}
        </div>
      </div>
    </>
  );
}

export default WeatherCard;