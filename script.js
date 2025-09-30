const apiKey = "8917b3584d9d6e4ae8eb08ff5f03717b"; 

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("description");
const iconEl = document.getElementById("icon");
const forecastContainer = document.getElementById("forecast-container");

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
        const { latitude, longitude } = position.coords;
        getWeather(latitude, longitude);
        getForecast(latitude, longitude);
    }, error => {
        cityEl.textContent = "Location access denied";
    });
} else {
    cityEl.textContent = "Geolocation not supported";
}

async function getWeather(lat, lon) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();
    cityEl.textContent = `${data.name}, ${data.sys.country}`;
    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    descEl.textContent = data.weather[0].description;
    iconEl.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

async function getForecast(lat, lon) {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();

    const dailyForecast = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    forecastContainer.innerHTML = "";
    dailyForecast.forEach((day, index) => {
        const forecastEl = document.createElement("div");
        forecastEl.classList.add("forecast-item");
        forecastEl.style.animationDelay = `${index * 0.2}s`;
        forecastEl.innerHTML = `
            <span>${new Date(day.dt_txt).toLocaleDateString()}</span>
            <div>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png" alt="icon">
                <span>${Math.round(day.main.temp)}°C</span>
            </div>
        `;
        forecastContainer.appendChild(forecastEl);
    });
}
