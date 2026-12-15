# Weather App

A small browser app that shows current weather conditions for a city. It uses
the OpenWeatherMap API and plain HTML, CSS, and JavaScript, with no build step.

## Run it

1. Create a free API key at [OpenWeatherMap](https://home.openweathermap.org/api_keys).
2. Copy the example config and add the key:

```bash
cp config.example.js config.js
```

```js
window.WEATHER_API_KEY = "your_key_here";
```

3. Serve the folder:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. Opening `index.html` directly also works, but a
local server is closer to a normal deployment.

## What it shows

- City and country
- Current temperature and feels-like temperature
- Weather description and icon
- Humidity
- Wind speed in km/h
- A clear error message for unknown cities or API problems

The layout follows the system light/dark preference and adapts to small screens.

## API key note

This is a client-side app, so the key is visible in the browser. That is fine for
a personal demo with a restricted key. For a public deployment, proxy the request
through a small server so the key stays private.

## Files

```text
index.html          page markup
style.css           layout and light/dark styles
app.js              API request and DOM updates
config.example.js   API key template
app-structure.html  a static map of the project files
```

## Limits

- No geolocation or city autocomplete.
- No forecast, only current conditions.
- No automated tests.
- The API is called directly from the browser.

This project was built as a JavaScript/API exercise, not as a production weather
service.
