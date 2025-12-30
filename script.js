const apiKey = "19d9d59d000c4a05a90121336250511";

// 🔹 Fetch and update weather for given city
async function fetchWeatherByCity(city, panel = "left") {
  console.log("[WeatherUI] Fetching weather for", city);

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP status: ${res.status}`);
    const data = await res.json();
    console.log("[WeatherUI] Success:", data);

    if (panel === "left") {
      // ✅ Left panel (Bhubaneswar)
      document.getElementById("city-name-left").textContent = data.location.name;
      document.getElementById("current-temp").textContent = `${data.current.temp_c}°`;
      document.getElementById("current-condition").textContent = data.current.condition.text;
      document.getElementById("wind-speed").textContent = `${data.current.wind_kph} Km/h`;
      document.getElementById("humidity").textContent = `${data.current.humidity}%`;

      const iconContainer = document.getElementById("main-icon-container");
      iconContainer.innerHTML = `<img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}" style="width:100px;">`;
    } else {
      // ✅ Right panel (New York)
      document.getElementById("city-name-right").textContent = data.location.name;
      document.getElementById("current-temp-right").textContent = `${data.current.temp_c}°`;
      document.getElementById("current-condition-right").textContent = data.current.condition.text;
      document.getElementById("wind-speed-right").textContent = `${data.current.wind_kph} Km/h`;
      document.getElementById("humidity-right").textContent = `${data.current.humidity}%`;

      const iconContainerRight = document.getElementById("main-icon-container-right");
      iconContainerRight.innerHTML = `<img src="https:${data.current.condition.icon}" alt="${data.current.condition.text}" style="width:100px;">`;
    }

  } catch (error) {
    console.error("[WeatherUI] fetchWeatherByCity error:", error);
  }
}

// 🕒 Update the current time every second
function updateTime() {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  document.getElementById("current-time").textContent = time;
  document.getElementById("current-time-right").textContent = time;
}
setInterval(updateTime, 1000);

// 🌤️ Initialize panels with fixed cities
function initWeather() {
  fetchWeatherByCity("Bhubaneswar, Odisha", "left");
  fetchWeatherByCity("New York", "right");
}

// Run on load
initWeather();
