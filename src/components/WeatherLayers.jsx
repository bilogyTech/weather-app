function WeatherLayers({
  layer,
  setLayer,
}) {
  const layers = [
    {
      label:
        "🌡 Temperature",
      value:
        "temp_new",
    },
    {
      label:
        "☁ Clouds",
      value:
        "clouds_new",
    },
    {
      label:
        "🌧 Rain",
      value:
        "precipitation_new",
    },
    {
      label:
        "💨 Wind",
      value:
        "wind_new",
    },
    {
      label:
        "🌀 Pressure",
      value:
        "pressure_new",
    },
  ];

  return (
    <div className="layer-box">
      {layers.map(
        (item) => (
          <button
            key={
              item.value
            }
            className={
              layer ===
              item.value
                ? "active-layer"
                : ""
            }
            onClick={() =>
              setLayer(
                item.value
              )
            }
          >
            {item.label}
          </button>
        )
      )}
    </div>
  );
}

export default WeatherLayers;