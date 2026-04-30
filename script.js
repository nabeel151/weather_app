const apiKey = "eeb7353ff0375058a49d1956c6f4e731";

// 🔍 Manual search (your existing function)
async function getWeather() {
  const city = document.getElementById("city").value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("Error: " + data.message);
      return;
    }

    displayWeather(data);

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
}

// Get weather by location 
async function getWeatherByLocation(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("Error: " + data.message);
      return;
    }

    displayWeather(data);

  } catch (error) {
    console.log(error);
  }
}

//  Display data (reusable)
function displayWeather(data) {
  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
  document.getElementById("desc").innerText = "Weather: " + data.weather[0].description;
  document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
  document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " m/s";


    // Set weather icon
  // const iconCode = data.weather[0].icon;
  // const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // document.getElementById("icon").src = iconUrl;
}

// Auto run on page load
window.onload = function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        getWeatherByLocation(lat, lon);
      },
      function (error) {
        console.log("Location permission denied");
      }
    );
  } else {
    alert("Geolocation not supported");
  }
};