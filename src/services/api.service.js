const axios = require("axios");
const { API_KEY, BACKEND_URL } = require("../config/env");

exports.processCar = async (car) => {
  try {
    const payload= {
      "car": car
    }
    const { data } = await axios.post(
      `${BACKEND_URL}/download/car`,
      payload,
      {
        timeout: 300000,
        headers: {
          "x-api-key": API_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    
    return data;
  } catch (error) {
    console.error(
      "sendCar error:",
      error?.response?.data || error.message
    );

    throw new Error("SEND_CAR_FAILED");
  }
};