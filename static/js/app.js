// DOM Elements
const homeView = document.getElementById('home-view');
const weatherView = document.getElementById('weather-view');
const appContainer = document.getElementById('app-container');
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const backBtn = document.getElementById('back-btn');
const errorMessage = document.getElementById('error-message');
const unitToggle = document.getElementById('unit-toggle');

// Weather data storage
let currentWeatherData = null;
let isCelsius = true;

// Weather condition to background mapping
const weatherBackgrounds = {
    'Clear': 'sunny-bg',
    'Clouds': 'cloudy-bg',
    'Rain': 'rainy-bg',
    'Drizzle': 'rainy-bg',
    'Snow': 'snowy-bg',
    'Thunderstorm': 'rainy-bg',
    'Mist': 'cloudy-bg',
    'Smoke': 'cloudy-bg',
    'Haze': 'cloudy-bg',
    'Dust': 'cloudy-bg',
    'Fog': 'cloudy-bg',
    'Sand': 'cloudy-bg',
    'Ash': 'cloudy-bg',
    'Squall': 'rainy-bg',
    'Tornado': 'rainy-bg'
};

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
backBtn.addEventListener('click', showHomeView);
unitToggle.addEventListener('click', toggleTemperatureUnit);

// Functions
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    hideError();
    searchBtn.textContent = 'Loading...';
    searchBtn.disabled = true;
    
    try {
        const response = await fetch('/weather', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ city })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Failed to fetch weather data');
        }
        
        currentWeatherData = data;
        displayWeather(data);
        showWeatherView();
        
    } catch (error) {
        showError(error.message);
    } finally {
        searchBtn.textContent = 'Get Weather';
        searchBtn.disabled = false;
    }
}

function displayWeather(data) {
    // Update city name
    document.getElementById('city-name').textContent = `${data.city}, ${data.country}`;
    
    // Update description
    document.getElementById('weather-description').textContent = data.description;
    
    // Update weather icon
    const iconUrl = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
    document.getElementById('weather-icon').src = iconUrl;
    
    // Update temperature
    updateTemperatureDisplay(data.temperature, data.feels_like);
    
    // Update humidity
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    
    // Update wind speed
    document.getElementById('wind-speed').textContent = `${data.wind_speed} m/s`;
    
    // Update sunrise/sunset
    document.getElementById('sunrise').textContent = formatTime(data.sunrise);
    document.getElementById('sunset').textContent = formatTime(data.sunset);
    
    // Update background based on weather condition
    updateBackground(data.condition);
}

function updateTemperatureDisplay(temp, feelsLike) {
    const displayTemp = isCelsius ? temp : celsiusToFahrenheit(temp);
    const displayFeelsLike = isCelsius ? feelsLike : celsiusToFahrenheit(feelsLike);
    const unit = isCelsius ? '°C' : '°F';
    
    document.getElementById('temperature').textContent = `${Math.round(displayTemp)}°`;
    document.getElementById('feels-like').textContent = `Feels like ${Math.round(displayFeelsLike)}${unit}`;
}

function toggleTemperatureUnit() {
    isCelsius = !isCelsius;
    unitToggle.textContent = isCelsius ? '°C' : '°F';
    
    if (currentWeatherData) {
        updateTemperatureDisplay(
            currentWeatherData.temperature,
            currentWeatherData.feels_like
        );
    }
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
}

function updateBackground(condition) {
    // Remove all weather background classes
    Object.values(weatherBackgrounds).forEach(bgClass => {
        appContainer.classList.remove(bgClass);
    });
    
    // Add the appropriate background class
    const bgClass = weatherBackgrounds[condition] || 'gradient-bg';
    appContainer.classList.add(bgClass);
}

function showWeatherView() {
    homeView.classList.add('hidden');
    weatherView.classList.remove('hidden');
    weatherView.classList.add('fade-in');
}

function showHomeView() {
    weatherView.classList.add('hidden');
    homeView.classList.remove('hidden');
    homeView.classList.add('fade-in');
    cityInput.value = '';
    hideError();
    
    // Reset background
    Object.values(weatherBackgrounds).forEach(bgClass => {
        appContainer.classList.remove(bgClass);
    });
    appContainer.classList.add('gradient-bg');
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.classList.add('hidden');
}
