const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const form = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const statusElement = document.querySelector("#status");
const resultElement = document.querySelector("#weather-result");
const button = form.querySelector("button");

function setStatus(message, isError = false) {
  statusElement.textContent = message;
  statusElement.classList.toggle("error", isError);
}

function showWeather(data) {
  document.querySelector("#city").textContent = `${data.name}, ${data.sys.country}`;
  document.querySelector("#description").textContent = data.weather[0].description;
  document.querySelector("#temperature").textContent = Math.round(data.main.temp);
  document.querySelector("#feels-like").textContent = `${Math.round(data.main.feels_like)} °C`;
  document.querySelector("#humidity").textContent = `${data.main.humidity}%`;
  document.querySelector("#wind").textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

  const icon = document.querySelector("#weather-icon");
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  icon.alt = data.weather[0].description;

  resultElement.hidden = false;
}

async function getWeather(event) {
  event.preventDefault();

  if (!window.WEATHER_API_KEY) {
    setStatus("Add your OpenWeatherMap key to config.js first.", true);
    return;
  }

  const city = cityInput.value.trim();
  if (!city) return;

  button.disabled = true;
  setStatus("Looking up the weather…");

  const params = new URLSearchParams({
    q: city,
    appid: window.WEATHER_API_KEY,
    units: "metric",
  });

  try {
    const response = await fetch(`${API_URL}?${params}`);
    const data = await response.json();

    if (!response.ok) {
      const message = response.status === 404
        ? `No city found for “${city}”.`
        : data.message || "The weather service returned an error.";
      throw new Error(message);
    }

    showWeather(data);
    setStatus(`Updated ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`);
  } catch (error) {
    resultElement.hidden = true;
    setStatus(error.message, true);
  } finally {
    button.disabled = false;
  }
}

form.addEventListener("submit", getWeather);
