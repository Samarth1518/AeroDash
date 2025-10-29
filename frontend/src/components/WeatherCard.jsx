function WeatherCard({ weather }) {
  // Get weather icon URL from OpenWeatherMap
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-6 shadow-xl">
      <div className="flex items-center justify-between">
        {/* Left side - City and temperature */}
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-white/80 text-xl capitalize mb-4">{weather.description}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-7xl font-bold text-white">{weather.temperature}°</span>
            <span className="text-3xl text-white/80">C</span>
          </div>
          <p className="text-white/70 text-lg mt-2">Feels like {weather.feelsLike}°C</p>
        </div>

        {/* Right side - Weather icon */}
        <div className="flex flex-col items-center">
          <img src={iconUrl || "/placeholder.svg"} alt={weather.description} className="w-40 h-40" />
        </div>
      </div>

      {/* Weather details */}
      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/20">
        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-white/70 text-sm mb-1">Humidity</p>
          <p className="text-white text-2xl font-semibold">{weather.humidity}%</p>
        </div>
        <div className="bg-white/10 rounded-xl p-4">
          <p className="text-white/70 text-sm mb-1">Wind Speed</p>
          <p className="text-white text-2xl font-semibold">{weather.windSpeed} m/s</p>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
