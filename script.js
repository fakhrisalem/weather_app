const apiKey = "896a420be0288168a3bf25ebc20f4952";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value;
    if (city) {
        getWeatherData(city);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=en`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === 200) {
                displayWeatherData(data);
            } else {
                weatherInfo.innerHTML = `<p class="placeholder-text">City not found: ${city}</p>`;
            }
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            weatherInfo.innerHTML = `<p class="placeholder-text">Error fetching data. Please try again.</p>`;
        });
}

function getWeatherIconClass(iconCode) {
    switch(iconCode) {
        case '01d': return 'fas fa-sun';
        case '01n': return 'fas fa-moon';
        case '02d':
        case '02n': return 'fas fa-cloud-sun';
        case '03d':
        case '03n':
        case '04d':
        case '04n': return 'fas fa-cloud';
        case '09d':
        case '09n': return 'fas fa-cloud-showers-heavy';
        case '10d':
        case '10n': return 'fas fa-cloud-rain';
        case '11d':
        case '11n': return 'fas fa-bolt';
        case '13d':
        case '13n': return 'fas fa-snowflake';
        case '50d':
        case '50n': return 'fas fa-smog';
        default: return 'fas fa-cloud';
    }
}

function displayWeatherData(data) {
    const cityName = data.name;
    const country = data.sys.country;
    const temp = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const humidity = data.main.humidity;
    const windSpeed = Math.round(data.wind.speed * 3.6);
    const latitude = data.coord.lat.toFixed(2);
    const longitude = data.coord.lon.toFixed(2);
    const weatherIconClass = getWeatherIconClass(iconCode);

    const html = `
        <i class="${weatherIconClass} weather-icon"></i>
        <p class="temp">${temp}°C</p>
        <h2>${cityName}</h2>
        <p class="city-name-in">in ${country}</p>
        <div class="coords">
            <div>
                <span>Latitude:</span>
                <p>${latitude}</p>
            </div>
            <div>
                <span>Longitude:</span>
                <p>${longitude}</p>
            </div>
        </div>
        <div class="details-row">
            <div class="detail-item">
                <i class="fas fa-water"></i>
                <p class="value">${humidity}%</p>
                <span class="label">Humidity</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-wind"></i>
                <p class="value">${windSpeed} km/h</p>
                <span class="label">Wind Speed</span>
            </div>
        </div>
    `;
    weatherInfo.innerHTML = html;
}