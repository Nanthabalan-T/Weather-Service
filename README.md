# Weather Service

A simple weather service built with Express.js.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:
   ```
   PORT=5006
   WEATHER_API_KEY=your_api_key_here
   WEATHER_API_BASE_URL=https://api.openweathermap.org/data/2.5
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/weather?city={city}` - Get weather data for a city
- `GET /api/health` - Health check endpoint
