require('dotenv').config();
console.log('MONGO_URI present:', !!process.env.MONGO_URI);
console.log('OPENWEATHER_API_KEY present:', !!process.env.OPENWEATHER_API_KEY);
