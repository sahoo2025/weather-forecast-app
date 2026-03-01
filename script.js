const weatherData = {
  Bhubaneswar: {
    temp: "28°C",
    condition: "Sunny",
    humidity: "65%",
    wind: "12 km/h",
    icon: "sun",
    forecast: [
      { day: "Mon", min: "24°C", max: "30°C", cond: "☀" },
      { day: "Tue", min: "22°C", max: "29°C", cond: "⛅" },
      { day: "Wed", min: "23°C", max: "31°C", cond: "🌧" },
      { day: "Thu", min: "22°C", max: "29°C", cond: "⛅" },
      { day: "Fri", min: "24°C", max: "32°C", cond: "🌧" }
    ]
  },
  Delhi: {
    temp: "32°C",
    condition: "Cloudy",
    humidity: "55%",
    wind: "10 km/h",
    icon: "cloud",
    forecast: [
      { day: "Mon", min: "30°C", max: "35°C", cond: "☁" },
      { day: "Tue", min: "29°C", max: "34°C", cond: "☁" },
      { day: "Wed", min: "28°C", max: "33°C", cond: "☀" },
      { day: "Thu", min: "21°C", max: "29°C", cond: "⛅" },
      { day: "Fri", min: "22°C", max: "31°C", cond: "🌧" }
    ]
  },
  Mumbai: {
    temp: "35°C",
    condition: "Rainy",
    humidity: "58%",
    wind: "11 km/h",
    icon: "rain",
    forecast: [
      { day: "Mon", min: "30°C", max: "35°C", cond: "☁" },
      { day: "Tue", min: "29°C", max: "34°C", cond: "☁" },
      { day: "Wed", min: "28°C", max: "33°C", cond: "☀" },
      { day: "Thu", min: "25°C", max: "29°C", cond: "⛅" },
      { day: "Fri", min: "24°C", max: "31°C", cond: "🌧" }
    ]
  },
  Kolkata: {
    temp: "30°C",
    condition: "Sunny",
    humidity: "70%",
    wind: "14 km/h",
    icon: "sun",
    forecast: [
      { day: "Mon", min: "30°C", max: "35°C", cond: "☁" },
      { day: "Tue", min: "28°C", max: "36°C", cond: "☁" },
      { day: "Wed", min: "25°C", max: "33°C", cond: "☀" },
      { day: "Thu", min: "27°C", max: "38°C", cond: "⛅" },
      { day: "Fri", min: "31°C", max: "35°C", cond: "🌧" }
    ]
  },
  Bangalore: {
    temp: "24°C",
    condition: "Cloudy",
    humidity: "60%",
    wind: "8 km/h",
    icon: "cloud",
    forecast: [
      { day: "Mon", min: "22°C", max: "27°C", cond: "☁" },
      { day: "Tue", min: "21°C", max: "26°C", cond: "☁" },
      { day: "Wed", min: "23°C", max: "27°C", cond: "☀" },
      { day: "Thu", min: "25°C", max: "29°C", cond: "⛅" },
      { day: "Fri", min: "24°C", max: "30°C", cond: "🌧" }
    ]
  }
};

// ===== Dark Mode Variable =====
let darkMode = false;

// ===== Search Weather Function =====
function searchWeather() {
  const cityInput = document.getElementById("cityInput").value;
  const city = cityInput.trim();

  if (!weatherData[city]) {
    alert("City not found! Try: Bhubaneswar, Delhi, Mumbai, Kolkata, Bangalore");
    return;
  }

  const data = weatherData[city];

  document.getElementById("cityName").innerText = city;
  document.getElementById("temperature").innerText = data.temp;
  document.getElementById("condition").innerText = data.condition;
  document.getElementById("humidity").innerText = data.humidity;
  document.getElementById("wind").innerText = data.wind;

  renderForecast(data.forecast);
  changeBackground(data.condition);
}

// ===== Render Forecast =====
function renderForecast(forecast) {
  const forecastContainer = document.getElementById("forecast");
  forecastContainer.innerHTML = "";

  forecast.forEach(day => {
    const card = document.createElement("div");
    card.className =
      "bg-white/20 backdrop-blur-md rounded-xl p-4 text-center shadow-lg";

    card.innerHTML = `
      <h3 class="font-bold">${day.day}</h3>
      <p class="text-2xl">${day.cond}</p>
      <p>${day.min} - ${day.max}</p>
    `;

    forecastContainer.appendChild(card);
  });
}

// ===== Dynamic Background =====
function changeBackground(condition) {
  if (darkMode) return; // Don't override dark mode

  const body = document.getElementById("body");

  if (condition === "Sunny") {
    body.className =
      "bg-gradient-to-r from-yellow-400 to-orange-500 min-h-screen flex flex-col items-center text-white transition-all duration-700";
  } else if (condition === "Cloudy") {
    body.className =
      "bg-gradient-to-r from-gray-400 to-gray-700 min-h-screen flex flex-col items-center text-white transition-all duration-700";
  } else {
    body.className =
      "bg-gradient-to-r from-blue-700 to-indigo-900 min-h-screen flex flex-col items-center text-white transition-all duration-700";
  }
}

// ===== Dark Mode Toggle =====
function toggleDarkMode() {
  const body = document.getElementById("body");

  darkMode = !darkMode;

  if (darkMode) {
    body.className =
      "bg-gray-900 min-h-screen flex flex-col items-center text-white transition-all duration-700";
  } else {
    body.className =
      "bg-gradient-to-r from-blue-400 to-indigo-600 min-h-screen flex flex-col items-center text-white transition-all duration-700";
  }
}