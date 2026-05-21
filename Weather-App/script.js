const API_KEY = 'f83a02f6bc8dff90e4fc1a391d5c92c7';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const cityInput     = document.getElementById('city-input');
const searchBtn     = document.getElementById('search-btn');
const errorMsg      = document.getElementById('error-msg');
const weatherCard   = document.getElementById('weather-card');
const forecastSec   = document.getElementById('forecast-section');
const forecastGrid  = document.getElementById('forecast-grid');

searchBtn.addEventListener('click', searchWeather);

cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchWeather();
});

async function searchWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  errorMsg.textContent = '';

  try {
    const weatherRes = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!weatherRes.ok) throw new Error('City not found');

    const weatherData = await weatherRes.json();
    displayWeather(weatherData);

    // 2. Fetch 5 day forecast
    const forecastRes = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    const forecastData = await forecastRes.json();
    displayForecast(forecastData);

  } catch (error) {
    errorMsg.textContent = '❌ City not found. Please try again.';
    weatherCard.style.display = 'none';
    forecastSec.style.display = 'none';
  }
}

function displayWeather(data) {
  document.getElementById('city-name').textContent =
    `📍 ${data.name}, ${data.sys.country}`;

  document.getElementById('weather-desc').textContent =
    data.weather[0].description;

  document.getElementById('temperature').textContent =
    `${Math.round(data.main.temp)}°C`;

  document.getElementById('humidity').textContent =
    `Humidity: ${data.main.humidity}%`;

  document.getElementById('wind').textContent =
    `Wind: ${Math.round(data.wind.speed * 3.6)} km/h`;

  document.getElementById('feels-like').textContent =
    `Feels like: ${Math.round(data.main.feels_like)}°C`;

  document.getElementById('weather-icon').textContent =
    getWeatherEmoji(data.weather[0].main);

  weatherCard.style.display = 'block';
}

function displayForecast(data) {
  forecastGrid.innerHTML = '';

  const dailyForecasts = data.list.filter(item =>
    item.dt_txt.includes('12:00:00')
  ).slice(0, 5);

  dailyForecasts.forEach(day => {
    const date     = new Date(day.dt * 1000);
    const dayName  = date.toLocaleDateString('en-US', { weekday: 'short' });
    const temp     = Math.round(day.main.temp);
    const emoji    = getWeatherEmoji(day.weather[0].main);

    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `
      <div class="forecast-day">${dayName}</div>
      <div class="forecast-icon">${emoji}</div>
      <div class="forecast-temp">${temp}°C</div>
    `;

    forecastGrid.appendChild(card);
  });

  forecastSec.style.display = 'block';
}

function getWeatherEmoji(condition) {
  const conditions = {
    'Clear'       : '☀️',
    'Clouds'      : '☁️',
    'Rain'        : '🌧️',
    'Drizzle'     : '🌦️',
    'Thunderstorm': '⛈️',
    'Snow'        : '❄️',
    'Mist'        : '🌫️',
    'Fog'         : '🌫️',
    'Haze'        : '🌫️',
  };
  return conditions[condition] || '🌤️';
}
