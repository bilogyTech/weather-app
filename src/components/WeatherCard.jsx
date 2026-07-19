{forecast.length > 0 && (
  <div className="forecast">
    <h2>
      5-Day Forecast
    </h2>

    <div className="forecast-container">
      {forecast
        .filter(
          (_, index) =>
            index % 8 === 0
        )
        .map((item) => (
          <div
            key={item.dt}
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
                item.main.temp
              )}
              °C
            </p>

            <p>
              {
                item.weather[0]
                  .main
              }
            </p>
          </div>
        ))}
    </div>
  </div>
)}