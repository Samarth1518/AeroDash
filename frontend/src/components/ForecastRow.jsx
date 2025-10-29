function ForecastRow({ forecast }) {
  // Get weather icon URL
  const iconUrl = `https://openweathermap.org/img/wn/${forecast.icon}@2x.png`

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <div className="bg-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/20 transition-all">
      {/* Date */}
      <div className="flex-1">
        <p className="text-white font-semibold text-lg">{formatDate(forecast.date)}</p>
      </div>

      {/* Weather icon and description */}
      <div className="flex items-center gap-3 flex-1">
        <img src={iconUrl || "/placeholder.svg"} alt={forecast.description} className="w-12 h-12" />
        <p className="text-white/90 capitalize">{forecast.description}</p>
      </div>

      {/* Temperature */}
      <div className="flex items-center gap-6 flex-1 justify-end">
        <div className="text-right">
          <p className="text-white text-2xl font-bold">{forecast.temperature}°C</p>
        </div>
        <div className="flex gap-4 text-white/70 text-sm">
          <span>💧 {forecast.humidity}%</span>
          <span>💨 {forecast.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  )
}

export default ForecastRow
