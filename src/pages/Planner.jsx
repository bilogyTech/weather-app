import {
  useState,
  useEffect,
} from "react";

import {
  getWeather,
  getForecast,
} from "../services/weatherService";

import {
  generatePlan,
} from "../services/plannerService";

import {
  updateWeatherTheme,
} from "../utils/weatherTheme";

function Planner() {
  const [city,
    setCity] =
    useState("");

  const [weather,
    setWeather] =
    useState(null);

  const [plan,
    setPlan] =
    useState(null);

  const [listening,
    setListening] =
    useState(false);

  useEffect(() => {
    updateWeatherTheme(
      weather
    );
  }, [weather]);

  async function handleSearch() {
    if (!city.trim())
      return;

    try {
      let searchCity =
        city;

      const match =
        city.match(
          /in\s+([a-zA-Z\s]+)/i
        );

      if (match) {
        searchCity =
          match[1]
            .replace(
              "tomorrow",
              ""
            )
            .trim();
      }

      const weatherData =
        await getWeather(
          searchCity
        );

      const forecastData =
        await getForecast(
          searchCity
        );

      setWeather(
        weatherData
      );

      const planner =
        generatePlan(
          weatherData,
          forecastData
        );

      setPlan(
        planner
      );
    } catch (error) {
      alert(
        error.message
      );
    }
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
        "Voice search not supported"
      );

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.lang =
      "en-US";

    setListening(
      true
    );

    recognition.start();

    recognition.onresult =
      (event) => {
        const text =
          event.results[0][0]
            .transcript;

        setCity(text);
      };

    recognition.onend =
      () =>
        setListening(
          false
        );

    recognition.onerror =
      () =>
        setListening(
          false
        );
  }

  function PlannerSection({
    title,
    items,
  }) {
    if (
      !items ||
      items.length === 0
    )
      return null;

    return (
      <div className="planner-card">
        <h2>
          {title}
        </h2>

        <div className="planner-grid">
          {items.map(
            (
              item,
              index
            ) => (
              <div
                key={
                  index
                }
                className="stat-card"
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="planner-page">
      <h1>
        📅 AI Day Planner
      </h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="London or Plan my day in London tomorrow"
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
          Generate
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

      {weather && (
        <div className="planner-card">
          <h2>
            📍{" "}
            {
              weather.name
            }
          </h2>

          <h1>
            {Math.round(
              weather
                .main
                .temp
            )}
            °C
          </h1>

          <p>
            ☁{" "}
            {
              weather
                .weather[0]
                .description
            }
          </p>

          <p>
            💧 Humidity:
            {" "}
            {
              weather
                .main
                .humidity
            }
            %
          </p>

          <p>
            💨 Wind:
            {" "}
            {
              weather
                .wind
                .speed
            }
            m/s
          </p>
        </div>
      )}

      {plan && (
        <>
          <PlannerSection
            title="👕 Outfit Recommendation"
            items={
              plan.outfit
            }
          />

          <PlannerSection
            title="🏃 Fitness Planner"
            items={
              plan.fitness
            }
          />

          <PlannerSection
            title="🚗 Travel Advisory"
            items={
              plan.travel
            }
          />

          <PlannerSection
            title="🍲 Food Suggestion"
            items={
              plan.food
            }
          />

          <PlannerSection
            title="🎒 Things To Carry"
            items={
              plan.things
            }
          />

          <PlannerSection
            title="🩺 Health Alert"
            items={
              plan.health
            }
          />

          <PlannerSection
            title="🌿 Agriculture Tips"
            items={
              plan.agriculture
            }
          />
        </>
      )}
    </div>
  );
}

export default Planner;