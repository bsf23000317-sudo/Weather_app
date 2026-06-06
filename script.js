// Replace with your actual OpenWeatherMap API key
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; 

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const geoBtn = document.getElementById('geo-btn');
const weatherInfo = document.getElementById('weather-info');
const errorMsg = document.getElementById('error-msg');

const cityName = document.getElementById('city-name');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');

// Event Listeners
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeatherDataByCity(city);
  }
});

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (city) getWeatherDataByCity(city);
  }
});

geoBtn.addEventListener('click', getUserLocation);

// Fetch weather by City Name
async function getWeatherDataByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
  fetchWeather(url);
}

// Fetch weather by Coordinates (Geolocation)
async function getWeatherDataByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  fetchWeather(url);
}

// Core fetch function handling JSON & errors
async function fetchWeather(url) {
  try {
    showError(false); // Clear previous errors
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('City not found. Please try again.');
    }
    
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    showError(true, error.message);
    weatherInfo.classList.add('hidden');
  }
}

// Update the DOM dynamically
function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  condition.textContent = data.weather[0].description;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  
  const mainCondition = data.weather[0].main.toLowerCase();
  updateWeatherTheme(mainCondition);

  weatherInfo.classList.remove('hidden');
}

// Map weather condition to Icon and Background Theme
function updateWeatherTheme(condition) {
  // Clear previous body classes
  document.body.className = '';

  if (condition.includes('clear')) {
    weatherIcon.textContent = '☀️';
    document.body.classList.add('sunny');
  } else if (condition.includes('cloud')) {
    weatherIcon.textContent = '☁️';
    document.body.classList.add('cloudy');
  } else if (condition.includes('rain') || condition.includes('drizzle')) {
    weatherIcon.textContent = '🌧️';
    document.body.classList.add('rainy');
  } else if (condition.includes('snow')) {
    weatherIcon.textContent = '❄️';
    document.body.classList.add('snowy');
  } else if (condition.includes('thunderstorm')) {
    weatherIcon.textContent = '⛈️';
    document.body.classList.add('rainy');
  } else {
    weatherIcon.textContent = '🌫️'; // Default/Mist/Fog
    document.body.classList.add('cloudy');
  }
}

// Geolocation API Challenge
function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherDataByCoords(lat, lon);
      },
      () => {
        showError(true, "Location access denied. Please type a city name manually.");
      }
    );
  } else {
    showError(true, "Geolocation is not supported by your browser.");
  }
}

// Error UI helper
function showError(isTrue, message = '') {
  if (isTrue) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
  } else {
    errorMsg.classList.add('hidden');
  }
}