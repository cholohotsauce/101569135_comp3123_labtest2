// API returns Kelvin by default (see sample response), so convert here
export const kelvinTo = (k, unit) =>
  unit === 'C' ? Math.round(k - 273.15) : Math.round(((k - 273.15) * 9) / 5 + 32);

// format a unix timestamp using the city's own timezone offset (seconds)
export function cityTime(unix, tzOffset, opts) {
  const d = new Date((unix + tzOffset) * 1000);
  return d.toLocaleString('en-US', { timeZone: 'UTC', ...opts });
}

export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const capitalize = (s) =>
  s ? s.replace(/\b\w/g, (c) => c.toUpperCase()) : '';

// pick a background theme from the weather "main" field
export function themeFor(main, icon) {
  const night = icon?.endsWith('n');
  if (night) return 'night';
  switch (main) {
    case 'Clear': return 'clear';
    case 'Clouds': return 'clouds';
    case 'Rain':
    case 'Drizzle': return 'rain';
    case 'Thunderstorm': return 'storm';
    case 'Snow': return 'snow';
    default: return 'mist';
  }
}
