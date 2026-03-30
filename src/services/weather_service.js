import axios from "axios";

export const getWeather = async (city) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.API_KEY,
          units: "metric",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || "API error");
    } else {
      throw new Error("Unable to connect to weather service");
    }
  }
};


export const getCoordinates = async (city) => {
  try {
    const response = await axios.get(
      "http://api.openweathermap.org/geo/1.0/direct",
      {
        params: {
          q: city,
          limit: 1,
          appid: process.env.API_KEY,
        },
      }
    );

    const data = response.data;

    if (!data || data.length === 0) {
      throw new Error("City not found");
    }

    return {
      lat: data[0].lat,
      lon: data[0].lon,
    };
  } catch (error) {
    throw new Error("Failed to get coordinates");
  }
};

export const getHistoricalWeather = async (lat, lon, dt) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/3.0/onecall/timemachine",
      {
        params: {
          lat,
          lon,
          dt,
          appid: process.env.API_KEY,
          units: "metric",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || "API error");
    } else {
      throw new Error("Unable to connect to weather service");
    }
  }
};