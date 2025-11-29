import axios from "axios";

export const apiGet = async (url, params = {}) => {
  try {
    const response = await axios.get(url, { params });
    return response.data;
  } catch (error) {
    console.error("GET Error:", error);
    throw error;
  }
};

export const apiPost = async (url, payload = {}) => {
  try {
    const response = await axios.post(url, payload);
    return response.data;
  } catch (error) {
    console.error("POST Error:", error);
    throw error;
  }
};
