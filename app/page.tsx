"use client"

import type React from "react"

import { useState } from "react"

// Note: This is a preview adapter for v0.
// In your actual VS Code setup, you'll run the frontend and backend separately as described in the README.

function SearchBar({ onSearch, loading }: { onSearch: (city: string) => void; loading: boolean }) {
  const [city, setCity] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
      setCity("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-3">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name (e.g., London, New York, Tokyo)"
          className="flex-1 px-6 py-4 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 text-lg"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:bg-white/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  )
}

function WeatherCard({ weather }: { weather: any }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-6 shadow-xl">
      <div className="flex items-center justify-between">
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
        <div className="flex flex-col items-center">
          <img src={iconUrl || "/placeholder.svg"} alt={weather.description} className="w-40 h-40" />
        </div>
      </div>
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

function ForecastRow({ forecast }: { forecast: any }) {
  const iconUrl = `https://openweathermap.org/img/wn/${forecast.icon}@2x.png`

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <div className="bg-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/20 transition-all">
      <div className="flex-1">
        <p className="text-white font-semibold text-lg">{formatDate(forecast.date)}</p>
      </div>
      <div className="flex items-center gap-3 flex-1">
        <img src={iconUrl || "/placeholder.svg"} alt={forecast.description} className="w-12 h-12" />
        <p className="text-white/90 capitalize">{forecast.description}</p>
      </div>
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

function RecentSearches({ cities, onCityClick }: { cities: any[]; onCityClick: (city: string) => void }) {
  if (cities.length === 0) {
    return null
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">Recent Searches</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {cities.map((city, index) => (
          <div
            key={index}
            onClick={() => onCityClick(city)}
            className="group bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg cursor-pointer transition-all flex items-center gap-2"
          >
            <span className="text-white font-medium">{city}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Page() {
  const [weather, setWeather] = useState<any>(null)
  const [forecast, setForecast] = useState<any[]>([])
  const [recentCities, setRecentCities] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Mock data for demo purposes (since backend won't be running in v0 preview)
  const handleSearch = async (city: string) => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockWeather = {
        city: city,
        country: "UK",
        temperature: 15,
        feelsLike: 13,
        humidity: 72,
        windSpeed: 4.5,
        description: "partly cloudy",
        icon: "02d",
      }

      const mockForecast = [
        { date: "2025-10-30", temperature: 16, description: "sunny", icon: "01d", humidity: 65, windSpeed: 3.2 },
        { date: "2025-10-31", temperature: 14, description: "cloudy", icon: "03d", humidity: 70, windSpeed: 4.1 },
        { date: "2025-11-01", temperature: 13, description: "light rain", icon: "10d", humidity: 80, windSpeed: 5.5 },
        {
          date: "2025-11-02",
          temperature: 15,
          description: "partly cloudy",
          icon: "02d",
          humidity: 68,
          windSpeed: 3.8,
        },
        { date: "2025-11-03", temperature: 17, description: "sunny", icon: "01d", humidity: 60, windSpeed: 2.9 },
      ]

      setWeather(mockWeather)
      setForecast(mockForecast)

      if (!recentCities.includes(city)) {
        setRecentCities([city, ...recentCities].slice(0, 5))
      }
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">AeroDash</h1>
          <p className="text-white/80 text-lg">Your Personal Weather Forecast Dashboard</p>
          <div className="mt-4 bg-yellow-500/20 border border-yellow-500/50 text-white px-4 py-2 rounded-lg text-sm">
            <strong>Preview Mode:</strong> This is a demo with mock data. Follow the README to run the full MERN stack
            in VS Code.
          </div>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-white px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {weather && <WeatherCard weather={weather} />}

        {forecast.length > 0 && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h2>
            <div className="space-y-3">
              {forecast.map((day, index) => (
                <ForecastRow key={index} forecast={day} />
              ))}
            </div>
          </div>
        )}

        {recentCities.length > 0 && <RecentSearches cities={recentCities} onCityClick={handleSearch} />}
      </div>
    </div>
  )
}
