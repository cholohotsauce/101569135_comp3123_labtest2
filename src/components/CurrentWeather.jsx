import { iconUrl } from '../services/weatherApi';
import { capitalize, cityTime, kelvinTo } from '../utils/format';

export default function CurrentWeather({ data, unit }) {
  const w = data.weather[0];
  const day = cityTime(data.dt, data.timezone, { weekday: 'long' });
  const date = cityTime(data.dt, data.timezone, { day: 'numeric', month: 'short', year: 'numeric' });
  const time = cityTime(data.dt, data.timezone, { hour: 'numeric', minute: '2-digit' });

  return (
    <section className="current">
      <div>
        <h2 className="day">{day}</h2>
        <p className="muted">{date} · {time} local time</p>
        <p className="location">📍 {data.name}, {data.sys.country}</p>
        <p className="muted small">Lat {data.coord.lat} · Lon {data.coord.lon}</p>
      </div>
      <img className="main-icon" src={iconUrl(w.icon, '4x')} alt={w.description} />
      <div>
        <p className="temp">{kelvinTo(data.main.temp, unit)}°{unit}</p>
        <p className="condition">{w.main}</p>
        <p className="muted">{capitalize(w.description)}</p>
        <p className="muted small">
          H: {kelvinTo(data.main.temp_max, unit)}° · L: {kelvinTo(data.main.temp_min, unit)}°
        </p>
      </div>
    </section>
  );
}
