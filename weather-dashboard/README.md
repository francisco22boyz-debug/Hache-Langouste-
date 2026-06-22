# Weather Dashboard

A modern, responsive weather dashboard application that fetches real-time weather data from the OpenWeatherMap API.

## Features

✨ **Core Features:**
- Real-time weather data for any city
- Current weather conditions with detailed information
- 5-day weather forecast
- Hourly forecast for the next 24 hours
- City search with autocomplete suggestions
- Geolocation support for automatic location detection
- Responsive design for all devices
- Beautiful UI with smooth animations

📊 **Weather Information Displayed:**
- Current temperature and conditions
- "Feels like" temperature
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Visibility distance
- Weather icon visualization

## Getting Started

### 1. Get Your Free API Key

1. Visit [OpenWeatherMap API](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to "API keys" section
4. Copy your default API key

### 2. Configure the Application

1. Open `app.js`
2. Find this line: `this.apiKey = 'YOUR_API_KEY_HERE';`
3. Replace `YOUR_API_KEY_HERE` with your actual API key

Example:
```javascript
this.apiKey = 'abcdef1234567890abcdef1234567890';
```

### 3. Open the Application

Simply open `index.html` in your web browser. The application will:
- Request your location (if you allow)
- Show weather for your current location
- Allow you to search for other cities

## Usage

### Search for a City

1. Click on the search input field
2. Start typing a city name
3. Select from the suggestions (optional)
4. Press Enter or click the search button

### View Weather Details

- **Current Weather**: Shows temperature, conditions, and detailed metrics
- **5-Day Forecast**: Shows daily weather predictions
- **Hourly Forecast**: Shows weather for the next 24 hours

## Technical Stack

- **HTML5**: Structure and semantic markup
- **CSS3**: Responsive design, animations, and gradients
- **Vanilla JavaScript**: No dependencies required
- **OpenWeatherMap API**: Weather data provider

## API Endpoints Used

1. **Current Weather**
   - `/data/2.5/weather` - Get current weather by city or coordinates

2. **Forecast**
   - `/data/2.5/forecast` - Get 5-day forecast with 3-hour intervals

3. **Geocoding**
   - `/geo/1.0/direct` - Get city coordinates for search suggestions

## File Structure

```
weather-dashboard/
├── index.html       # Main HTML file
├── styles.css       # Styling and responsive design
├── app.js           # Application logic and API integration
└── README.md        # Documentation
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Explained

### Geolocation
If the browser has geolocation enabled and permission is granted, the app automatically shows weather for your current location on first load.

### Search Suggestions
As you type in the search box, the app fetches matching city names from OpenWeatherMap Geocoding API and displays them as suggestions.

### Responsive Design
The dashboard is fully responsive and works beautifully on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

### Error Handling
- Shows helpful error messages if API key is not set
- Handles network errors gracefully
- Displays error messages if city is not found

## API Limitations (Free Tier)

- 60 calls/minute
- UV Index not available
- Some advanced data not included
- 5-day forecast with 3-hour intervals (not hourly)

## Future Enhancements

- [ ] Weather alerts and warnings
- [ ] Multiple city comparison
- [ ] Weather history charts
- [ ] Air quality index
- [ ] UV index (paid API tier)
- [ ] Severe weather alerts
- [ ] Precipitation radar
- [ ] Save favorite cities
- [ ] Dark/Light theme toggle
- [ ] Multi-language support

## Troubleshooting

### "API Key not configured" error
- Make sure you've replaced `YOUR_API_KEY_HERE` with your actual API key in `app.js`
- Check that your API key is correct and active

### City not found
- Try searching with the full city name
- Include the country if there are multiple cities with the same name
- Check your internet connection

### No weather data displayed
- Wait a moment for the API to respond
- Check the browser console for error messages
- Verify your API key has not exceeded rate limits

## License

This project is open source and available under the MIT License.

## Credits

- Weather data: [OpenWeatherMap](https://openweathermap.org)
- Icons: [Font Awesome](https://fontawesome.com)

## Support

For more information about the OpenWeatherMap API:
- [API Documentation](https://openweathermap.org/api)
- [API FAQ](https://openweathermap.org/faq)
- [Support](https://openweathermap.org/appid)
