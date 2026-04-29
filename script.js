async function getWeather() {
  const city = document.getElementById("city").value;

  const apiKey = "387328730f487209e757a5e98b58c169";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // /Handle api errors
    if (data.cod !== 200) {
      alert("Error: " + data.message);
      return;
    }

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
    document.getElementById("desc").innerText = "Weather: " + data.weather[0].description;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " m/s";
//    document.getElementById("precipitation").innerText = "Precipitation: " + data.main.precipitation + "%";

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
}