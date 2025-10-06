async function getWeatherByCity() {
  const city = document.getElementById("city-input").value.trim();
  if (!city) return alert("Please enter a city name.");
  const url = `/weather?city=${encodeURIComponent(city)}`;
  fetchWeather(url);
}

function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        const url = `/weather?lat=${latitude}&lon=${longitude}`;
        fetchWeather(url);
      },
      () => alert("Location access denied.")
    );
  } else {
    alert("Geolocation not supported by your browser.");
  }
}

async function fetchWeather(url) {
  try {
    const res = await fetch(url);

    // check Content-Type first
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Server did not return JSON");
    }

    const data = await res.json();

    if (!res.ok || data.error) throw new Error(data.error || "Weather not found");

    updateWeatherCard(data);
  } catch (error) {
    alert(`Error fetching weather data: ${error.message}`);
    console.error(error);
  }
}



function updateWeatherCard(data) {
  const weatherCard = document.getElementById("weather-card");
  weatherCard.classList.remove("hidden");

  document.getElementById("city-name").textContent = data.name;
  document.getElementById("date-time").textContent = new Date().toLocaleString();

  const iconCode = data.weather[0].icon;
  document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const desc = data.weather[0].description;
  document.getElementById("weather-description").textContent =
    desc.charAt(0).toUpperCase() + desc.slice(1);

  document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
  document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
}
