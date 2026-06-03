let userInput = document.getElementById("searbar");
let searchBtn = document.getElementById("searchbtn");
const welcomeCard = document.querySelector(".welcome-card");

const apikey = "f0619d82cf10475cea2c3e4c1934fffc";
const apiurl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const weatherIcons = {
  Clouds: "clouds.png",
  Clear: "clear.png",
  Rain: "rain.png",
  Drizzle: "drizzle.png",
  Snow: "snow.png",
  Mist: "mist.png",
  Smoke: "mist.png",
  Haze: "mist.png",
  Dust: "dust.png",
  Fog: "mist.png",
  Sand: "dust.png",
  Ash: "dust.png",
  Squall: "wind.png",
  Tornado: "tornado.png",
  Thunderstorm: "thunder.png",
};

async function WeatherCheck(cityName) {
  try {
    const response = await fetch(apiurl + cityName + `&appid=${apikey}`);
    const errorMsg = document.querySelector(".error-message");
    const responseDiv = document.querySelector(".response");

    if (response.status === 404) {
      errorMsg.textContent =
        "⚠️ City not found. Please check spelling and try again.";
      errorMsg.style.display = "block";
      responseDiv.classList.remove("active");
      if (welcomeCard) welcomeCard.style.display = "block";
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    // Update temperature
    document.getElementById("cityTemp").textContent =
      Math.round(data.main.temp) + "°C";

    // Update city name with country
    document.getElementById("cityName").textContent =
      data.name + ", " + data.sys.country;

    // Update humidity
    document.getElementById("humidity").textContent = data.main.humidity + "%";

    // Update wind speed
    document.getElementById("wind").textContent =
      Math.round(data.wind.speed * 10) / 10 + " Km/h";

    // Update pressure
    document.getElementById("pressure").textContent =
      data.main.pressure + " mb";

    // Update description
    document.getElementById("discription").textContent =
      data.weather[0].description;

    // Update weather icon
    let weatherType = data.weather[0].main;
    let weatherIcon = document.getElementById("weatherimage");
    weatherIcon.src = weatherIcons[weatherType] || "default.png";

    // Show response and hide welcome card
    responseDiv.classList.add("active");
    if (welcomeCard) welcomeCard.style.display = "none";
    errorMsg.style.display = "none";
    userInput.value = "";
  } catch (error) {
    console.error("Error:", error);
    document.querySelector(".error-message").textContent =
      "❌ An error occurred. Please try again.";
    document.querySelector(".error-message").style.display = "block";
    document.querySelector(".response").classList.remove("active");
    if (welcomeCard) welcomeCard.style.display = "block";
  }
}

searchBtn.addEventListener("click", function () {
  let cityName = userInput.value.trim();
  const errorMsg = document.querySelector(".error-message");

  if (cityName === "") {
    errorMsg.textContent = "⚠️ Please enter a city name.";
    errorMsg.style.display = "block";
    document.querySelector(".response").classList.remove("active");
    if (welcomeCard) welcomeCard.style.display = "block";
  } else {
    WeatherCheck(cityName);
  }
});

// Allow Enter key to search
userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
