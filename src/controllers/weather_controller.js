import { getWeather } from "../services/weather_service.js";
import {get_la_weather} from "../services/la_weather_service.js";
import cache from "../cache/cache_service.js";
import { formatWeather } from "../utils/format_weather.js";
import {getCoordinates, getHistoricalWeather} from "../services/weather_service.js";
import redisClient from "../cache/redis_client.js";

export const fetchWeather = async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({
      error: "City is required",
    });
  }

  const cacheKey = `weather-${city.toLowerCase()}`;

  try {
    // 1. Check Redis
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json({
        source: "redis",
        data: JSON.parse(cachedData),
      });
    }

    // 2. Fetch from API
    const rawData = await getWeather(city);
    const formattedData = formatWeather(rawData);

    // 3. Store in Redis
    await redisClient.setEx(
      cacheKey,
      600,
      JSON.stringify(formattedData)
    );

    // 4. Return response
    res.json({
      source: "api",
      data: formattedData,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};


export const fetchHistoricalWeather = async (req, res) => {
  const { city, dt } = req.query;

  if (!city || !dt) {
    return res.status(400).json({
      error: "City and dt (timestamp) are required",
    });
  }

  try {
    // Step 1: city → coordinates
    const { lat, lon } = await getCoordinates(city);

    // Step 2: coordinates → weather
    const data = await getHistoricalWeather(lat, lon, dt);

    // Step 3: extract useful info
    const weather = data.data[0];

    res.json({
      city,
      temperature: weather.temp,
      description: weather.weather[0].description,
      humidity: weather.humidity,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};