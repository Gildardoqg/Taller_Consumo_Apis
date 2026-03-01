/*const inputBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const erroMessage = document.querySelector(".error");

async function checkWeather(city) {
    const apiKey = '6dbec899db02d5aa2581e61d7247a1c6';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    console.log(data);
    updateWeatherUI(data);
}
function updateWeatherUI(data) {
    document.querySelector(".temp").innerHTML = `${Math.round (data.main.temp)}&deg;C`;
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML = ` ${data.wind.speed} km/h`;

    const weatherIcons = {
        Clear: "images/clear.png",
        Snow: "images/snow.png",
        Rain: "images/rain.png",
        Clouds: "images/clouds.png"
    }
    weatherIcon.src = weatherIcons[data.weather[0].main] || "images/rain.png";
    weatherIcon.style.display = "block";

}







searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});*/
const inputBox = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-bar button");
const weatherIcon = document.querySelector(".weather-icon");
const weather = document.querySelector(".weather");
const erroMessage = document.querySelector(".error");

async function checkWeather(city) {
    const apiKey = '6dbec899db02d5aa2581e61d7247a1c6';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.cod == 404) {
        erroMessage.style.display = "block";
        weather.style.display = "none";
    } else {
        erroMessage.style.display = "none";
        weather.style.display = "block";
        updateWeatherUI(data);
    }
}

function updateWeatherUI(data) {
    document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)}°C`;
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
    document.querySelector(".wind").innerHTML = `${data.wind.speed} km/h`;

    const weatherIcons = {
        Clear: "images/clear.png",
        Snow: "images/snow.png",
        Rain: "images/rain.png",
        Clouds: "images/clouds.png"
    }

    weatherIcon.src = weatherIcons[data.weather[0].main] || "images/rain.png";
    weatherIcon.style.display = "block";

}
searchBtn.addEventListener("click", () => {
    checkWeather(inputBox.value);
});
