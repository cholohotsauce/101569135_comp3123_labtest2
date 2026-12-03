import axios from 'axios';
import { from } from 'rxjs';
import { map } from 'rxjs/operators';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const client = axios.create({ baseURL: BASE_URL });

// Current weather for a city, wrapped in an RxJS Observable
export function getCurrentWeather$(city) {
  return from(
    client.get('/weather', { params: { q: city, appid: API_KEY } })
  ).pipe(map((res) => res.data));
}

// 5 day / 3 hour forecast (free tier)
export function getForecast$(city) {
  return from(
    client.get('/forecast', { params: { q: city, appid: API_KEY } })
  ).pipe(map((res) => res.data));
}

export const iconUrl = (code, size = '2x') =>
  `https://openweathermap.org/img/wn/${code}@${size}.png`;
