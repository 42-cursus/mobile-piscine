# Module 02 - API and Data Management

## What to Turn In
- **Turn-in directory:** `mobileModule02`
- **Files to turn in:** `medium_weather_app` and all necessary files

## Exercises Summary
1. **ex00 (Where are we?):** 
   - Implement device GPS geolocation
   - Handle permission (grant/deny)
   - Display coordinates when permission granted
   - Allow city search when permission denied

2. **ex01 (Searcher):**
   - Search bar with city suggestions
   - Show city name, region, country in suggestions
   - Max 5 suggestions, update dynamically
   - Use Open-Meteo Geocoding API

3. **ex02 (Fill the Views):**
   - **Currently tab:** location (city name, region, and country), temp (°C), weather description (cloudy / sunny), wind speed (km/h)
   - **Today tab:** location (city name, region, and country), hourly list (time, temp, description, wind)
   - **Weekly tab:** location (city name, region, and country), daily list (date, min/max temp, description)
   - Stay on current tab after search
   - Remember last search data when switching tabs
   - Use Open-Meteo Weather Forecast API

4. **ex03 (What's wrong with you?):**
   - Handle invalid city names
   - Handle API connection failures
   - Show error messages until resolved

## Common Pitfalls
- Copy previous module project to new repository
- Handle both GPS and manual search
- Don't use external API for geolocation - use device GPS
- Geocoding API from Open-Meteo for coordinates ↔ city name
- Weather API from Open-Meteo
- Start on "Currently" tab by default
- Handle empty/error states gracefully
