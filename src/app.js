import express from "express";
import dotenv from "dotenv";
import weatherRoutes from "./routes/weather_route.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api", weatherRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});