export function generatePlan(
  weather
) {
  const temp =
    weather.main.temp;

  const condition =
    weather.weather[0].main;

  const humidity =
    weather.main.humidity;

  let outfit = [];
  let fitness = [];
  let travel = [];
  let food = [];
  let health = [];
  let things = [];
  let agriculture = [];

  if (temp > 35) {
    outfit.push(
      "👕 Wear light clothes"
    );

    things.push(
      "💧 Carry water bottle"
    );

    food.push(
      "🍨 Eat cold foods"
    );

    health.push(
      "⚠ Heat Stroke Risk"
    );
  }

  if (temp < 18) {
    outfit.push(
      "🧥 Wear a jacket"
    );

    food.push(
      "☕ Drink hot beverages"
    );
  }

  if (
    condition ===
    "Rain"
  ) {
    outfit.push(
      "☂ Carry raincoat"
    );

    things.push(
      "☔ Carry umbrella"
    );

    travel.push(
      "⚠ Roads may be slippery"
    );

    food.push(
      "☕ Tea & Pakora"
    );

    agriculture.push(
      "🌾 Avoid irrigation today"
    );
  }

  if (
    condition ===
    "Clouds"
  ) {
    food.push(
      "☕ Good weather for coffee"
    );
  }

  if (
    temp >= 22 &&
    temp <= 32
  ) {
    fitness.push(
      "🏃 Great weather for jogging"
    );
  }

  if (humidity > 80) {
    health.push(
      "💧 High humidity discomfort"
    );

    agriculture.push(
      "🍄 Fungal disease risk"
    );
  }

  return {
    outfit,
    fitness,
    travel,
    food,
    health,
    things,
    agriculture,
  };
}