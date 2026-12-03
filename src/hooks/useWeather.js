import { useEffect, useState } from 'react';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { getCurrentWeather$, getForecast$ } from '../services/weatherApi';

// Fetches current weather + forecast whenever the city changes
export default function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setError('');

    const sub = forkJoin({
      current: getCurrentWeather$(city),
      forecast: getForecast$(city).pipe(catchError(() => of(null))),
    }).subscribe({
      next: ({ current, forecast }) => {
        setWeather(current);
        setForecast(forecast);
        setLoading(false);
      },
      error: (err) => {
        const msg =
          err.response?.status === 404
            ? `City "${city}" was not found. Try another name.`
            : err.response?.status === 401
            ? 'Invalid API key. Check VITE_OWM_API_KEY.'
            : 'Could not load weather data. Please try again.';
        setError(msg);
        setLoading(false);
      },
    });

    // cleanup: cancel the request if city changes before it finishes
    return () => sub.unsubscribe();
  }, [city]);

  return { weather, forecast, loading, error };
}
