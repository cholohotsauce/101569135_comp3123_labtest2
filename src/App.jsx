import { useCallback, useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import DetailsPanel from './components/DetailsPanel';
import Forecast from './components/Forecast';
import useWeather from './hooks/useWeather';
import { themeFor } from './utils/format';
import './App.css';

export default function App() {
  const [city, setCity] = useState('Toronto');
  const [unit, setUnit] = useState('C');
  const { weather, forecast, loading, error } = useWeather(city);

  const handleSearch = useCallback((c) => setCity(c), []);

  // update the browser tab title whenever new data comes in
  useEffect(() => {
    if (weather) document.title = `${weather.name} weather | Lab Test 2`;
  }, [weather]);

  const theme = weather ? themeFor(weather.weather[0].main, weather.weather[0].icon) : 'clear';

  return (
    <div className={`app theme-${theme}`}>
      <header>
        <h1>Weather <span>Forecast</span></h1>
        <div className="unit-toggle">
          {['C', 'F'].map((u) => (
            <button key={u} className={unit === u ? 'active' : ''} onClick={() => setUnit(u)}>°{u}</button>
          ))}
        </div>
      </header>

      <SearchBar onSearch={handleSearch} currentCity={weather?.name} />

      {error && <p className="error">⚠ {error}</p>}
      {loading && !weather && <p className="loading">Loading weather…</p>}

      {weather && (
        <main className={loading ? 'card dim' : 'card'}>
          <CurrentWeather data={weather} unit={unit} />
          <div className="right">
            <DetailsPanel data={weather} unit={unit} />
            <Forecast data={forecast} unit={unit} />
          </div>
        </main>
      )}

      <footer>Data from OpenWeatherMap · COMP 3123 Lab Test 2 · 101569135</footer>
    </div>
  );
}
