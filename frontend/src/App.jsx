// frontend/src/App.jsx
import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastRow from "./components/ForecastRow";
import RecentSearches from "./components/RecentSearches";
import Footer from "./components/Footer";
import {
  fetchWeather,
  fetchForecast,
  saveRecentSearch,
  getRecentSearches,
} from "./utils/api";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [recentCities, setRecentCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    try {
      const cities = await getRecentSearches();
      setRecentCities(Array.isArray(cities) ? cities : []);
    } catch (err) {
      console.error("Failed to load recent searches:", err);
    }
  };

  const handleSearch = async (city) => {
    try {
      if (!city || typeof city !== "string" || !city.trim()) return;

      setLoading(true);
      setError(null);

      const [weatherData, forecastData] = await Promise.all([
        fetchWeather(city),
        fetchForecast(city),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);

      // Save recent search (best-effort)
      try {
        await saveRecentSearch(weatherData.city || city);
        await loadRecentSearches();
      } catch (e) {
        console.warn("Could not save recent search:", e);
      }
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message || "Failed to fetch weather data. Please try again.");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRecentCityClick = (city) => {
    handleSearch(city);
  };

  return (
    <div className="min-h-screen py-8 px-4 flex flex-col">
      <div className="max-w-4xl mx-auto flex-grow">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">AeroDash</h1>
          <p className="text-white/80 text-lg">Your Personal Weather Forecast Dashboard</p>
        </header>

        {/* Search */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Error */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-white px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Weather */}
        {weather && <WeatherCard weather={weather} />}

        {/* Forecast */}
        {forecast && forecast.length > 0 && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h2>
            <div className="space-y-3">
              {forecast.map((day, i) => (
                <ForecastRow key={i} forecast={day} />
              ))}
            </div>
          </div>
        )}

        {/* Recent */}
        <RecentSearches
          cities={recentCities}
          onCityClick={handleRecentCityClick}
          onRefresh={loadRecentSearches}
        />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
