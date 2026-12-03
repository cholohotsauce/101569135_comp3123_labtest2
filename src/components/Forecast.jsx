import { iconUrl } from '../services/weatherApi';
import { cityTime, kelvinTo } from '../utils/format';

// The free forecast API gives 3-hour steps; group them by day
function toDaily(list, tz) {
  const days = {};
  list.forEach((item) => {
    const key = cityTime(item.dt, tz, { year: 'numeric', month: '2-digit', day: '2-digit' });
    const hour = Number(cityTime(item.dt, tz, { hour: 'numeric', hour12: false }));
    if (!days[key]) days[key] = { dt: item.dt, min: item.main.temp_min, max: item.main.temp_max, icon: item.weather[0].icon, desc: item.weather[0].main, bestHour: 99 };
    const d = days[key];
    d.min = Math.min(d.min, item.main.temp_min);
    d.max = Math.max(d.max, item.main.temp_max);
    // prefer the reading closest to noon for the icon
    if (Math.abs(hour - 12) < Math.abs(d.bestHour - 12)) {
      d.bestHour = hour;
      d.icon = item.weather[0].icon;
      d.desc = item.weather[0].main;
    }
  });
  return Object.values(days).slice(0, 5);
}

export default function Forecast({ data, unit }) {
  if (!data) return null;
  const days = toDaily(data.list, data.city.timezone);
  return (
    <section className="forecast">
      <h3>5-day forecast</h3>
      <div className="forecast-grid">
        {days.map((d, i) => (
          <div className="fday" key={d.dt}>
            <span>{i === 0 ? 'Today' : cityTime(d.dt, data.city.timezone, { weekday: 'short' })}</span>
            <img src={iconUrl(d.icon)} alt={d.desc} />
            <small>{d.desc}</small>
            <strong>{kelvinTo(d.max, unit)}°</strong>
            <span className="muted">{kelvinTo(d.min, unit)}°</span>
          </div>
        ))}
      </div>
    </section>
  );
}
