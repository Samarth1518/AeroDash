import express from "express"
import axios from "axios"
import CitySearch from "../models/CitySearch.js"

const router = express.Router()

// OpenWeatherMap API base URL
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5"

// GET /api/weather?city=cityname - Fetch current weather
router.get("/weather", async (req, res) => {
  try {
    const { city } = req.query

    if (!city) {
      return res.status(400).json({ error: "City name is required" })
    }

    // Fetch current weather from OpenWeatherMap API (metric = Celsius)
    const response = await axios.get(`${WEATHER_API_URL}/weather`, {
      params: {
        q: city,
        appid: process.env.OPENWEATHER_API_KEY,
        units: "metric", // Temperature in Celsius
      },
    })

    // Extract relevant data
    const weatherData = {
      city: response.data.name,
      country: response.data.sys.country,
      temperature: Math.round(response.data.main.temp),
      feelsLike: Math.round(response.data.main.feels_like),
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      timestamp: new Date().toISOString(),
    }

    res.json(weatherData)
  } catch (error) {
    console.error("Weather API Error:", error.message)
    if (error.response?.status === 404) {
      return res.status(404).json({ error: "City not found" })
    }
    res.status(500).json({ error: "Failed to fetch weather data" })
  }
})

// GET /api/forecast?city=cityname - Fetch 5-day forecast
router.get("/forecast", async (req, res) => {
  try {
    const { city } = req.query

    if (!city) {
      return res.status(400).json({ error: "City name is required" })
    }

    // Fetch 5-day forecast from OpenWeatherMap API
    const response = await axios.get(`${WEATHER_API_URL}/forecast`, {
      params: {
        q: city,
        appid: process.env.OPENWEATHER_API_KEY,
        units: "metric",
      },
    })

    // Process forecast data - get one forecast per day at noon
    const forecastList = response.data.list.filter((item) => item.dt_txt.includes("12:00:00"))

    const forecast = forecastList.slice(0, 5).map((item) => ({
      date: item.dt_txt.split(" ")[0],
      temperature: Math.round(item.main.temp),
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      humidity: item.main.humidity,
      windSpeed: item.wind.speed,
    }))

    res.json(forecast)
  } catch (error) {
    console.error("Forecast API Error:", error.message)
    if (error.response?.status === 404) {
      return res.status(404).json({ error: "City not found" })
    }
    res.status(500).json({ error: "Failed to fetch forecast data" })
  }
})

// GET /api/recent - Get recent searched cities (last 5)
router.get("/recent", async (req, res) => {
  try {
    // Fetch last 5 searched cities, sorted by most recent
    const recentCities = await CitySearch.find().sort({ searchedAt: -1 }).limit(5)

    res.json(recentCities)
  } catch (error) {
    console.error("Database Error:", error.message)
    res.status(500).json({ error: "Failed to fetch recent searches" })
  }
})

// POST /api/recent - Save a city search
router.post("/recent", async (req, res) => {
  try {
    const { city } = req.body

    if (!city) {
      return res.status(400).json({ error: "City name is required" })
    }

    // Check if city already exists, update timestamp if it does
    const existingCity = await CitySearch.findOne({ city })

    if (existingCity) {
      existingCity.searchedAt = new Date()
      await existingCity.save()
      return res.json(existingCity)
    }

    // Create new city search record
    const newCitySearch = new CitySearch({ city })
    await newCitySearch.save()

    res.status(201).json(newCitySearch)
  } catch (error) {
    console.error("Database Error:", error.message)
    res.status(500).json({ error: "Failed to save city search" })
  }
})

// DELETE /api/recent/:city - Delete a city from recent list
router.delete("/recent/:city", async (req, res) => {
  try {
    const { city } = req.params

    const deletedCity = await CitySearch.findOneAndDelete({ city })

    if (!deletedCity) {
      return res.status(404).json({ error: "City not found in recent searches" })
    }

    res.json({ message: "City removed from recent searches", city })
  } catch (error) {
    console.error("Database Error:", error.message)
    res.status(500).json({ error: "Failed to delete city" })
  }
})

export default router
