# 101569135_comp3123_labtest2 – Weather App

COMP 3123 Full Stack Development I – Lab Test 2

A React weather app that shows the **current weather** and a **5-day forecast** for any city, using real-time data from the **OpenWeatherMap API**.

**Live app:** https://101569135-comp3123-labtest2.vercel.app

## Features

- Search any city (submit with the button, or just type: an RxJS stream debounces the input and searches automatically)
- Quick city buttons (Toronto, Vancouver, London, Tokyo, Mumbai, Sydney)
- Current weather card: day, date, local time, city/country, coordinates, OpenWeatherMap icon, temperature, condition, description, high/low
- Details panel: feels like, humidity, wind speed + direction, pressure, visibility, cloudiness, max/min temp, sunrise, sunset (in the city's own time zone)
- 5-day forecast with icons and high/low temperatures
- °C / °F toggle (the API returns Kelvin, converted in the app)
- Background theme changes with the weather (clear, clouds, rain, storm, snow, mist, night)
- Error message for unknown cities, loading state, responsive layout for mobile
- Montserrat font from Google Fonts

## API used

**OpenWeatherMap** (free tier)

- Current weather: `GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}`
- Forecast: `GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}`
- Icons: `https://openweathermap.org/img/wn/{icon}@2x.png`

## React concepts used

| Concept | Where |
|---|---|
| `useState` | `App.jsx` (city, unit), `useWeather.js` (weather, forecast, loading, error), `SearchBar.jsx` (input text) |
| `useEffect` | `useWeather.js` fetches whenever the city changes and unsubscribes on cleanup; `SearchBar.jsx` subscribes to the input stream; `App.jsx` updates the page title |
| Props | `App` passes `data` and `unit` to `CurrentWeather`, `DetailsPanel`, `Forecast`; `onSearch` and `currentCity` to `SearchBar` |
| Custom hook | `src/hooks/useWeather.js` |
| RxJS | `weatherApi.js` wraps axios calls in Observables (`from`, `map`); `useWeather.js` uses `forkJoin` + `catchError`; `SearchBar.jsx` uses a `Subject` with `debounceTime`, `distinctUntilChanged`, `filter` |
| axios | API calls in `src/services/weatherApi.js` |

## Project structure

```
src/
  App.jsx / App.css
  components/  SearchBar, CurrentWeather, DetailsPanel, Forecast
  hooks/       useWeather.js
  services/    weatherApi.js
  utils/       format.js
```

## Setup

```bash
git clone https://github.com/cholohotsauce/101569135_comp3123_labtest2.git
cd 101569135_comp3123_labtest2
npm install
cp .env.example .env      # then put your OpenWeatherMap key in .env
npm run dev               # http://localhost:5173
```

`.env`:

```
VITE_OWM_API_KEY=your_openweathermap_api_key
```

Build for production with `npm run build`.

## Deployment

Hosted on **Vercel**. The `VITE_OWM_API_KEY` environment variable is set in the Vercel project settings.

## Screenshots

### 1. Home – current weather for Toronto (loads on start)
Current weather card with the OpenWeatherMap icon, today's details panel and the 5-day forecast. The background theme follows the weather (cloudy grey here).

![Toronto](screenshots/01_toronto.jpg)

### 2. Search – typing a city (Tokyo)
Typing in the search box triggers an automatic search through the RxJS debounce stream. Tokyo was at night, so the night theme is applied.

![Search Tokyo](screenshots/02_search_tokyo.jpg)

### 3. °F toggle (Mumbai)
Quick city button + temperature unit switched to Fahrenheit.

![Fahrenheit](screenshots/03_fahrenheit_mumbai.jpg)

### 4. Error handling – city not found
Searching for a city that does not exist shows an error message and keeps the last result.

![Error](screenshots/04_error.jpg)

### 5. Responsive mobile layout (London)

![Mobile](screenshots/05_mobile_london.jpg)

### 6. Clear-sky daytime theme (Sydney)

![Sydney](screenshots/06_sydney_clear.jpg)


## Notes / assumptions

- The free OpenWeatherMap plan is used, so the forecast comes from the 5-day / 3-hour endpoint and is grouped per day in the app (the reading closest to noon picks the icon).
- Temperatures come back in Kelvin (as in the sample response) and are converted in `src/utils/format.js`.
- Times are shown in the searched city's local time using the `timezone` offset from the response.
- Because this is a front-end only app, the API key is part of the built bundle. That is fine for a free key in a lab, but a real app would call the API through a backend.
