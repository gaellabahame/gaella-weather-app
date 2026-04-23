const apiKey = "b0b3d374e01515177d887136a62d51f3";

// Load last searched city
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    getWeather(lastCity);
  }
};

async function getWeather(cityParam) {
  const cityInput = document.getElementById("cityInput");
  const city = cityParam || cityInput.value;

  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const weatherBox = document.getElementById("weather");

  loading.classList.remove("hidden");
  error.textContent = "";
  weatherBox.classList.add("hidden");

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    const data = await response.json();

    // 🔥 REAL ERROR HANDLING
    if (data.cod === "404") {
      throw new Error("Location not found");
    }

    if (data.cod === 401) {
      throw new Error("Invalid API key (wait or check key)");
    }

    // DISPLAY DATA
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temp").textContent = `🌡 Temp: ${data.main.temp}°C`;
    document.getElementById("condition").textContent = `☁ ${data.weather[0].description}`;
    document.getElementById("feels").textContent = `🤒 Feels like: ${data.main.feels_like}°C`;
    document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent = `💨 Wind: ${data.wind.speed} m/s`;

    weatherBox.classList.remove("hidden");

    // SAVE LAST CITY
    localStorage.setItem("lastCity", city);

  } catch (err) {
    error.textContent = "❌ " + err.message;
  }

  loading.classList.add("hidden");
}

// GEOLOCATION
function getLocation() {
  const error = document.getElementById("error");

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );

      const data = await response.json();

      document.getElementById("cityName").textContent = data.name;
      document.getElementById("temp").textContent = `🌡 Temp: ${data.main.temp}°C`;
      document.getElementById("condition").textContent = `☁ ${data.weather[0].description}`;
      document.getElementById("feels").textContent = `🤒 Feels like: ${data.main.feels_like}°C`;
      document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
      document.getElementById("wind").textContent = `💨 Wind: ${data.wind.speed} m/s`;

      document.getElementById("weather").classList.remove("hidden");
    },
    () => {
      error.textContent = "❌ Unable to get your location";
    }
  );
}