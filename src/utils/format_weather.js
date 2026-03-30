export const formatWeather = (data) => {
  return {
    city: data.name,
    temperature: data.main.temp,
    min_temp:data.main.temp_min,
    max_temp:data.main.temp_max,
    description: data.weather[0].description,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    base: data.base
  };
};