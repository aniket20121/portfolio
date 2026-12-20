/* Weather picker list (Step 9 split): kept THREE-free so the dock (initial
   bundle) never pulls three.js in — the heavy env lives in core/weather.js
   and is only loaded with the lazy 3D Stage. Dock sets appStore.weather;
   WeatherFX (inside the Stage) subscribes and tweens the environment. */
export const WEATHERS = [
  { id: 'clear', icon: '☀️', label: 'Clear' },
  { id: 'rain', icon: '🌧️', label: 'Rain' },
  { id: 'snow', icon: '❄️', label: 'Snow' },
  { id: 'sunset', icon: '🌅', label: 'Sunset' },
  { id: 'night', icon: '🌙', label: 'Night' },
]
export const WEATHER_IDS = WEATHERS.map((w) => w.id)
