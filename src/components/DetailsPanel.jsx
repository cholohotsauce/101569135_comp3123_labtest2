import { cityTime, kelvinTo, windDirection } from '../utils/format';

function Row({ label, value }) {
  return (
    <div className="row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function DetailsPanel({ data, unit }) {
  const t = (unix) => cityTime(unix, data.timezone, { hour: 'numeric', minute: '2-digit' });
  return (
    <section className="details">
      <h3>Today's details</h3>
      <Row label="Feels like" value={`${kelvinTo(data.main.feels_like, unit)}°${unit}`} />
      <Row label="Humidity" value={`${data.main.humidity} %`} />
      <Row label="Wind" value={`${(data.wind.speed * 3.6).toFixed(1)} km/h ${windDirection(data.wind.deg)}`} />
      <Row label="Air pressure" value={`${data.main.pressure} hPa`} />
      <Row label="Visibility" value={`${(data.visibility / 1000).toFixed(1)} km`} />
      <Row label="Cloudiness" value={`${data.clouds.all} %`} />
      <Row label="Max temp" value={`${kelvinTo(data.main.temp_max, unit)}°${unit}`} />
      <Row label="Min temp" value={`${kelvinTo(data.main.temp_min, unit)}°${unit}`} />
      <Row label="Sunrise" value={t(data.sys.sunrise)} />
      <Row label="Sunset" value={t(data.sys.sunset)} />
    </section>
  );
}
