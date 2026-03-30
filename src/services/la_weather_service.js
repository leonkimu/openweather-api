import axios from "axios"

export const get_la_weather = async (city) => {
    try{
            const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
            params: {
                q: city,
                appid: process.env.API_KEY,
                units: "metric",
            }
        }
    );
    return response.data;
    }
    catch(error){
        if(error.response){
            throw new Error(error.response.data.message || "API error")
        }
        else{
            throw new Error("Unable to connect to weather service.")
        }
    }

}; 