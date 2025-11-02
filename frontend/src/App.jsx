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

  // inside App.jsx (only replace these functions)
const loadRecentSearches = async () => {
  try {
    const cities = await getRecentSearches();
    setRecentCities(cities || []);
  } catch (err) {
    console.error("loadRecentSearches error:", err);
    setRecentCities([]);
  }
};

const handleSearch = async (city) => {
  if (!city || !city.trim()) return;

  setLoading(true);
  setError(null);

  try {
    // do weather + forecast in parallel; safeFetch returns null/[] on errors
    const [weatherData, forecastData] = await Promise.all([fetchWeather(city), fetchForecast(city)]);

    if (!weatherData) {
      setError("Could not fetch weather. Try again.");
      setWeather(null);
      setForecast([]);
      return;
    }

    setWeather(weatherData);
    setForecast(forecastData || []);

    // Save recent search but don't block UI if it fails
    try {
      await saveRecentSearch(weatherData.city || city);
      // reload recent searches but don't throw if it fails
      const updated = await getRecentSearches();
      setRecentCities(updated || []);
    } catch (saveErr) {
      console.warn("saveRecentSearch error (ignored):", saveErr);
    }
  } catch (err) {
    console.error("Search error:", err);
    setError("Failed to fetch weather. Please try again.");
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
