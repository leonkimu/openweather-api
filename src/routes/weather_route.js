import express from "express";
import { fetchWeather } from "../controllers/weather_controller.js";
import { fetchHistoricalWeather } from "../controllers/weather_controller.js";
import { rateLimiter } from "../middleware/rate_limiter.js";


const router = express.Router();

router.get("/weather",rateLimiter,fetchWeather);

router.get("/weather/history", fetchHistoricalWeather);
export default router;