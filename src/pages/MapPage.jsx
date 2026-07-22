import {
  useState,
  useEffect,
} from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import WeatherLayers from "../components/WeatherLayers";

import {
  updateWeatherTheme,
} from "../utils/weatherTheme";

const API_KEY =
  import.meta.env
    .VITE_OPENWEATHER_API_KEY;

function ClickHandler({
  setPosition,
  setWeather,
}) {
  useMapEvents({
    async click(e) {
      const lat =
        e.latlng.lat;

      const lon =
        e.latlng.lng;

      setPosition([
        lat,
        lon,
      ]);

      try {
        const response =
          await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
          );

        const data =
          await response.json();

        setWeather(
          data
        );
      } catch (
        error
      ) {
        console.log(
          error
        );
      }
    },
  });

  return null;
}

function MapPage() {
  const [position,
    setPosition] =
    useState([
      23.8315,
      91.2868,
    ]);

  const [layer,
    setLayer] =
    useState(
      "temp_new"
    );

  const [weather,
    setWeather] =
    useState(null);

  useEffect(() => {
    updateWeatherTheme(
      weather
    );
  }, [weather]);

  return (
    <div className="map-page">
      <h1>
        🗺 Weather Map
      </h1>

      <WeatherLayers
        layer={layer}
        setLayer={
          setLayer
        }
      />

      <MapContainer
        center={position}
        zoom={6}
        style={{
          height:
            "75vh",
          width:
            "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <TileLayer
          url={`https://tile.openweathermap.org/map/${layer}/{z}/{x}/{y}.png?appid=${API_KEY}`}
          opacity={
            0.6
          }
        />

        <Marker
          position={
            position
          }
        >
          <Popup>
            {weather ? (
              <>
                <h3>
                  {
                    weather.name
                  }
                </h3>

                <p>
                  🌡{" "}
                  {
                    weather
                      .main
                      .temp
                  }
                  °C
                </p>

                <p>
                  ☁{" "}
                  {
                    weather
                      .weather[0]
                      .description
                  }
                </p>

                <p>
                  💨{" "}
                  {
                    weather
                      .wind
                      .speed
                  }
                  m/s
                </p>
              </>
            ) : (
              "Click on map"
            )}
          </Popup>
        </Marker>

        <ClickHandler
          setPosition={
            setPosition
          }
          setWeather={
            setWeather
          }
        />
      </MapContainer>

      {weather && (
        <div className="map-weather-card">
          <h2>
            📍{" "}
            {
              weather.name
            }
          </h2>

          <div className="map-stats">
            <div className="stat-card">
              🌡 Temp

              <span>
                {
                  weather
                    .main
                    .temp
                }
                °C
              </span>
            </div>

            <div className="stat-card">
              🤗 Feels Like

              <span>
                {
                  weather
                    .main
                    .feels_like
                }
                °C
              </span>
            </div>

            <div className="stat-card">
              💧 Humidity

              <span>
                {
                  weather
                    .main
                    .humidity
                }
                %
              </span>
            </div>

            <div className="stat-card">
              🌬 Wind

              <span>
                {
                  weather
                    .wind
                    .speed
                }
                {" "}
                m/s
              </span>
            </div>

            <div className="stat-card">
              ☁ Clouds

              <span>
                {
                  weather
                    .clouds
                    .all
                }
                %
              </span>
            </div>

            <div className="stat-card">
              🧭 Pressure

              <span>
                {
                  weather
                    .main
                    .pressure
                }
                hPa
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MapPage;