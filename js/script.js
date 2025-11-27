const API_KEY = "8f535d14c8ce03d22e0c051c466c9481";

let currentCity = "Delhi";
let isFahrenheit = false;
let forecastData = [];

function generateForecast() {
    const conditions = ["Sunny", "Cloudy", "Rainy", "Snowy"];
    const list = [];
    let today = new Date();

    for (let i = 1; i <= 3; i++) {
        let date = new Date();
        date.setDate(today.getDate() + i);

        list.push({
            date: date.toDateString(),
            temp: Math.random() * 15 + 20,
            condition: conditions[Math.floor(Math.random() * conditions.length)],
            humidity: Math.random() * 100
        });
    }

    return list;
}

async function fetchCurrentWeather(city) {
    if (city.trim() === "") return alert("Enter a city!");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error();

        const data = await res.json();

        forecastData = generateForecast();
        displayWeather(city, data);
        displayForecast();

    } catch {
        alert("City not found!");
    }
}

function displayWeather(city, data) {
    const box = document.getElementById("current-weather");

    let temp = data.main.temp;
    let unit = "°C";

    if (isFahrenheit) {
        temp = (temp * 9/5) + 32;
        unit = "°F";
    }

    box.innerHTML = `
        <h3>${city}</h3>
        <p><strong>Temperature:</strong> ${temp.toFixed(1)}${unit}</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
    `;
}

function displayForecast() {
    const container = document.getElementById("forecast-days");
    container.innerHTML = "";

    let unit = isFahrenheit ? "°F" : "°C";

    forecastData.forEach(day => {
        let temp = day.temp;

        if (isFahrenheit) {
            temp = (temp * 9/5) + 32;
        }

        container.innerHTML += `
            <div class="day-card">
                <h4>${day.date}</h4>
                <p>${day.condition}</p>
                <p>${temp.toFixed(1)}${unit}</p>
                <p>Humidity: ${day.humidity.toFixed(1)}%</p>
            </div>
        `;
    });
}

document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value.trim();
    if (city) {
        currentCity = city;
        fetchCurrentWeather(city);
    }
});

document.getElementById("refresh-btn").addEventListener("click", () => {
    fetchCurrentWeather(currentCity);
});

document.getElementById("toggle-btn").addEventListener("click", () => {
    isFahrenheit = !isFahrenheit;
    fetchCurrentWeather(currentCity);
});

window.addEventListener("load", () => {
    fetchCurrentWeather(currentCity);
});
