// Weather Dashboard Application
// Using OpenWeatherMap API (Free Tier)

class WeatherDashboard {
  constructor() {
    // Get your free API key from: https://openweathermap.org/api
    this.apiKey = 'YOUR_API_KEY_HERE'; // Replace with your API key
    this.weatherApiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    this.forecastApiUrl = 'https://api.openweathermap.org/data/2.5/forecast';
    this.geoUrl = 'https://api.openweathermap.org/geo/1.0/direct';
    this.coordsApiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    this.currentCity = null;
    this.currentCoords = null;

    this.init();
  }

  init() {
    this.cacheElements();
    this.attachEventListeners();
    this.loadDefaultWeather();
  }

  cacheElements() {
    this.cityInput = document.getElementById('cityInput');
    this.searchBtn = document.getElementById('searchBtn');
    this.loadingSpinner = document.getElementById('loadingSpinner');
    this.errorMessage = document.getElementById('errorMessage');
    this.weatherContent = document.getElementById('weatherContent');
    this.suggestions = document.getElementById('suggestions');
    this.forecastContainer = document.getElementById('forecastContainer');
    this.hourlyContainer = document.getElementById('hourlyContainer');
    this.cityName = document.getElementById('cityName');
    this.weatherDescription = document.getElementById('weatherDescription');
    this.lastUpdated = document.getElementById('lastUpdated');
    this.temperature = document.getElementById('temperature');
    this.weatherIcon = document.getElementById('weatherIcon');
    this.humidity = document.getElementById('humidity');
    this.windSpeed = document.getElementById('windSpeed');
    this.pressure = document.getElementById('pressure');
    this.visibility = document.getElementById('visibility');
    this.feelsLike = document.getElementById('feelsLike');
    this.uvIndex = document.getElementById('uvIndex');
  }

  attachEventListeners() {
    this.searchBtn.addEventListener('click', () => this.handleSearch());
    this.cityInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSearch();
    });
    this.cityInput.addEventListener('input', (e) => this.handleInputChange(e));
  }

  loadDefaultWeather() {
    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          this.fetchWeatherByCoords(latitude, longitude);
        },
        () => {
          // Fallback to a default city if geolocation fails
          this.fetchWeatherByCity('London');
        }
      );
    } else {
      this.fetchWeatherByCity('London');
    }
  }

  handleSearch() {
    const city = this.cityInput.value.trim();
    if (city) {
      this.fetchWeatherByCity(city);
      this.suggestions.innerHTML = '';
    }
  }

  handleInputChange(e) {
    const query = e.target.value.trim();
    if (query.length < 2) {
      this.suggestions.innerHTML = '';
      return;
    }
    this.fetchCitySuggestions(query);
  }

  async fetchCitySuggestions(query) {
    if (!this.isApiKeySet()) return;

    try {
      const response = await fetch(
        `${this.geoUrl}?name=${query}&limit=5&appid=${this.apiKey}`
      );
      const data = await response.json();

      this.suggestions.innerHTML = '';
      if (data.length > 0) {
        data.forEach((city) => {
          const suggestion = document.createElement('div');
          suggestion.className = 'suggestion-item';
          suggestion.textContent = `${city.name}${city.state ? ', ' + city.state : ''}, ${city.country}`;
          suggestion.addEventListener('click', () => {
            this.cityInput.value = city.name;
            this.fetchWeatherByCity(city.name);
            this.suggestions.innerHTML = '';
          });
          this.suggestions.appendChild(suggestion);
        });
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  }

  async fetchWeatherByCity(city) {
    if (!this.isApiKeySet()) return;

    this.showLoading();
    try {
      const response = await fetch(
        `${this.weatherApiUrl}?q=${city}&units=metric&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      this.currentCoords = { lat: data.coord.lat, lon: data.coord.lon };
      this.fetchForecastData(data);
    } catch (error) {
      this.showError(`Error: ${error.message}`);
      this.hideLoading();
    }
  }

  async fetchWeatherByCoords(lat, lon) {
    if (!this.isApiKeySet()) return;

    this.showLoading();
    try {
      const response = await fetch(
        `${this.coordsApiUrl}?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch weather');
      }

      const data = await response.json();
      this.currentCoords = { lat: data.coord.lat, lon: data.coord.lon };
      this.cityInput.value = data.name;
      this.fetchForecastData(data);
    } catch (error) {
      this.showError(`Error: ${error.message}`);
      this.hideLoading();
    }
  }

  async fetchForecastData(currentData) {
    if (!this.isApiKeySet()) return;

    try {
      const response = await fetch(
        `${this.forecastApiUrl}?lat=${currentData.coord.lat}&lon=${currentData.coord.lon}&units=metric&appid=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch forecast');
      }

      const forecastData = await response.json();
      this.displayWeather(currentData, forecastData);
    } catch (error) {
      this.showError(`Error: ${error.message}`);
    } finally {
      this.hideLoading();
    }
  }

  displayWeather(currentData, forecastData) {
    // Update current weather
    this.cityName.textContent = `${currentData.name}, ${currentData.sys.country}`;
    this.weatherDescription.textContent = this.capitalize(currentData.weather[0].description);
    this.lastUpdated.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    this.temperature.textContent = Math.round(currentData.main.temp);
    this.weatherIcon.src = `https://openweathermap.org/img/wn/${currentData.weather[0].icon}@4x.png`;
    this.humidity.textContent = `${currentData.main.humidity}%`;
    this.windSpeed.textContent = `${currentData.wind.speed.toFixed(1)} m/s`;
    this.pressure.textContent = `${currentData.main.pressure} hPa`;
    this.visibility.textContent = `${(currentData.visibility / 1000).toFixed(1)} km`;
    this.feelsLike.textContent = `${Math.round(currentData.main.feels_like)}°C`;
    this.uvIndex.textContent = 'N/A'; // UV index not in free tier

    // Display forecast
    this.displayForecast(forecastData);
    this.displayHourlyForecast(forecastData);

    this.showWeatherContent();
  }

  displayForecast(data) {
    const dailyForecasts = {};

    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = [];
      }
      dailyForecasts[date].push(item);
    });

    this.forecastContainer.innerHTML = '';
    let dayCount = 0;

    Object.entries(dailyForecasts).forEach(([date, forecasts]) => {
      if (dayCount >= 5) return;

      const midPoint = Math.floor(forecasts.length / 2);
      const forecast = forecasts[midPoint];

      const temps = forecasts.map((f) => f.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);

      const forecastCard = document.createElement('div');
      forecastCard.className = 'forecast-card';
      forecastCard.innerHTML = `
        <div class="day">${this.formatDate(forecast.dt * 1000)}</div>
        <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" alt="Weather">
        <div class="temp">${Math.round(forecast.main.temp)}°C</div>
        <div class="temp-range">↓ ${Math.round(minTemp)}° ↑ ${Math.round(maxTemp)}°</div>
        <div class="description">${forecast.weather[0].main}</div>
      `;
      this.forecastContainer.appendChild(forecastCard);
      dayCount++;
    });
  }

  displayHourlyForecast(data) {
    this.hourlyContainer.innerHTML = '';

    data.list.slice(0, 24).forEach((item) => {
      const hourlyCard = document.createElement('div');
      hourlyCard.className = 'hourly-card';
      const time = new Date(item.dt * 1000);
      const hours = time.getHours().toString().padStart(2, '0');
      const minutes = time.getMinutes().toString().padStart(2, '0');

      hourlyCard.innerHTML = `
        <div class="time">${hours}:${minutes}</div>
        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="Weather">
        <div class="temp">${Math.round(item.main.temp)}°C</div>
        <div class="conditions">${item.weather[0].main}</div>
      `;
      this.hourlyContainer.appendChild(hourlyCard);
    });
  }

  formatDate(timestamp) {
    const date = new Date(timestamp);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]}`;
  }

  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  showLoading() {
    this.loadingSpinner.classList.remove('hidden');
    this.weatherContent.classList.add('hidden');
    this.errorMessage.classList.add('hidden');
  }

  hideLoading() {
    this.loadingSpinner.classList.add('hidden');
  }

  showError(message) {
    this.errorMessage.textContent = message;
    this.errorMessage.classList.remove('hidden');
    this.weatherContent.classList.add('hidden');
  }

  showWeatherContent() {
    this.weatherContent.classList.remove('hidden');
    this.errorMessage.classList.add('hidden');
  }

  isApiKeySet() {
    if (this.apiKey === 'YOUR_API_KEY_HERE') {
      this.showError(
        '⚠️ API Key not configured! Please get a free API key from https://openweathermap.org/api and replace YOUR_API_KEY_HERE in app.js'
      );
      return false;
    }
    return true;
  }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new WeatherDashboard();
});