import redisClient from "../cache/redis_client.js";

const WINDOW_SIZE = 60; // seconds
const MAX_REQUESTS = 5;

export const rateLimiter = async (req, res, next) => {
  try {
    const ip =
  req.headers["x-forwarded-for"] ||
  req.socket.remoteAddress ||
  "127.0.0.1";

const normalizedIP = ip.replace("::ffff:", "").replace("::1", "127.0.0.1");

const key = `rate-limit-${normalizedIP}`;
    console.log("RATE LIMITER HIT");
console.log("IP:", ip);
console.log("Normalized IP:", normalizedIP);
console.log("Key:", key);
    const currentRequests = await redisClient.get(key);
    console.log("Current requests:", currentRequests);

    if (currentRequests && parseInt(currentRequests) >= MAX_REQUESTS) {
      return res.status(429).json({
        error: "Too many requests, try again later",
      });
    }

    if (currentRequests) {
  await redisClient.incr(key);
} else {
  await redisClient.setEx(key, WINDOW_SIZE, "1");
}
const ttl = await redisClient.ttl(key);
if (ttl === -1) {
  await redisClient.expire(key, WINDOW_SIZE);
}

    next();
  } catch (err) {
    console.error("Rate limiter error:", err);
    next(); // allow request if Redis fails
  }
};