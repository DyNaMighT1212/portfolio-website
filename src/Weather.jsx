import React, { useState, useEffect } from "react";

function Weather() {
  const [city, setCity] = useState("Mumbai");
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(`https://api.weatherbit.io/v2.0/current?city=${city}&key=4e4b52575aec49a1abb54515262504`)
      .then(res => res.json())
      .then(data => {
        setWeather(data.data[0]);
      });
  }, [city]); 

  return (
    <div>
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={() => setCity(input)}>Search</button>

      {weather && (
        <div>
          <h3>{weather.city_name}</h3>
          <p>Temp: {weather.temp}°C</p>
          <p>{weather.weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;