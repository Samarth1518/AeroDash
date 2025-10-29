# AeroDash - Weather Forecast Application

A full-stack MERN weather dashboard application that allows users to search for cities and view current weather conditions, 5-day forecasts, and maintain a history of recent searches.

## Features

- **Real-time Weather Data**: Get current weather information including temperature, humidity, wind speed, and weather conditions
- **5-Day Forecast**: View detailed weather predictions for the next 5 days
- **Recent Searches**: Automatically saves searched cities to MongoDB for quick access
- **Responsive Design**: Beautiful gradient UI built with Tailwind CSS
- **RESTful API**: Clean backend architecture with Express.js

## Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Axios for API calls

### Backend
- Node.js & Express.js
- MongoDB with Mongoose ODM
- OpenWeatherMap API integration
- CORS enabled

## Project Structure

\`\`\`
aerodash/
├── backend/
│   ├── models/
│   │   └── CitySearch.js          # MongoDB schema for city searches
│   ├── routes/
│   │   └── weatherRoutes.js       # API routes for weather and searches
│   ├── .env.example               # Environment variables template
│   ├── package.json
│   └── server.js                  # Express server setup
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx      # City search input component
│   │   │   ├── WeatherCard.jsx    # Current weather display
│   │   │   ├── ForecastRow.jsx    # Individual forecast day component
│   │   │   └── RecentSearches.jsx # Recent cities list
│   │   ├── utils/
│   │   │   └── api.js             # API utility functions
│   │   ├── App.jsx                # Main application component
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Global styles with Tailwind
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
\`\`\`

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenWeatherMap API key

### 1. Get API Keys

#### MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string

#### OpenWeatherMap API
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section
4. Copy your API key

### 2. Backend Setup

\`\`\`bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env file with your credentials
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/aerodash?retryWrites=true&w=majority
# OPENWEATHER_API_KEY=your_api_key_here
# PORT=5000

# Start the backend server
npm run dev
\`\`\`

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

\`\`\`bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

The frontend will start on `http://localhost:3000`

## API Endpoints

### Weather Endpoints

- **GET** `/api/weather?city=cityname`
  - Fetches current weather data for a city
  - Returns temperature in Celsius

- **GET** `/api/forecast?city=cityname`
  - Fetches 5-day weather forecast
  - Returns one forecast per day at noon

### Recent Searches Endpoints

- **GET** `/api/recent`
  - Retrieves last 5 searched cities

- **POST** `/api/recent`
  - Saves a city search to database
  - Body: `{ "city": "London" }`

- **DELETE** `/api/recent/:city`
  - Removes a city from recent searches

## Usage

1. **Search for a City**: Enter a city name in the search bar and click "Search"
2. **View Weather**: See current temperature, humidity, wind speed, and conditions
3. **Check Forecast**: Scroll down to view the 5-day forecast
4. **Quick Access**: Click on any recent search to quickly view that city's weather again
5. **Clear History**: Use the "Clear All" button to remove all recent searches

## Environment Variables

### Backend (.env)

\`\`\`env
MONGO_URI=your_mongodb_connection_string
OPENWEATHER_API_KEY=your_openweather_api_key
PORT=5000
\`\`\`

## Development

### Backend Development
\`\`\`bash
cd backend
npm run dev  # Uses nodemon for auto-restart
\`\`\`

### Frontend Development
\`\`\`bash
cd frontend
npm run dev  # Vite dev server with hot reload
\`\`\`

## Production Build

### Frontend
\`\`\`bash
cd frontend
npm run build
npm run preview  # Preview production build
\`\`\`

### Backend
\`\`\`bash
cd backend
npm start  # Production mode
\`\`\`

## Troubleshooting

### Common Issues

1. **"City not found" error**
   - Check spelling of city name
   - Try adding country code (e.g., "London,UK")

2. **API connection errors**
   - Verify your OpenWeatherMap API key is active
   - Check if backend server is running on port 5000

3. **MongoDB connection failed**
   - Verify MongoDB URI is correct
   - Check if your IP is whitelisted in MongoDB Atlas
   - Ensure network access is configured

4. **CORS errors**
   - Ensure backend is running on port 5000
   - Check frontend is making requests to correct URL

## License

MIT License - feel free to use this project for learning and development.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Built with React, Express, MongoDB, and Node.js
