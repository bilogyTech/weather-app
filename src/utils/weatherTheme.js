export function updateWeatherTheme(
  weather
) {
  document.body.classList.remove(
    "clear",
    "clouds",
    "rain",
    "drizzle",
    "snow",
    "mist",
    "haze",
    "fog",
    "thunderstorm"
  );

  if (!weather)
    return;

  const condition =
    weather.weather[0].main.toLowerCase();

  document.body.classList.add(
    condition
  );
}