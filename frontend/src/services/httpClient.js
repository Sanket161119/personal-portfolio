import axios from "axios";
import { BASE_URL } from "../config/appConfig.js";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});
axios.defaults.withCredentials = true;

// Request Interceptor
axiosInstance.interceptors.request.use(
  (req) => {
    console.log("Request initiated:", req.url);
    return req;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(new Error(`Request error: ${error.message}`));
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("Response received from:", response.config.url);
    return response.data;
  },
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error);
    console.error("Response error:", error);
    
    const errorMessage = error.response
      ? error.response.data?.message || error.response.statusText || error.message
      : "Network error: Unable to reach the server.";
      
    return Promise.reject(new Error(errorMessage));
  }
);

const httpLayer = {
    getRequest: async (url, config = {}) => {
      try {
        const response = await axiosInstance.get(url, config);
        console.log("Response is coming", response);
        return response;
      } catch (error) {
        if (axios.isCancel(error)) throw error;
        console.error(`GET request failed for ${url}:`, error);
        throw error;
      }
    },
  
  postRequest: async (url, data, config = {}) => {
    try {
      const response = await axiosInstance.post(url, data, config);
      return response;
    } catch (error) {
      console.error(`POST request failed for ${url}:`, error);
      throw error;
    }
  },
  
  putRequest: async (url, params) => {
    console.log("Recieved data", params)
    try {
      const response =  await axiosInstance.put(url, params);
      return response;
    } catch (error) {
      console.error(`PUT request failed for ${url}:`, error);
      throw error;
    }
  },
  
  deleteRequest: async (url,params = {}, config = {}) => {
    try {
      const response=  await axiosInstance.delete(url,{data:params, ...config});
      return response;
    } catch (error) {
      console.error(`DELETE request failed for ${url}:`, error);
      throw error;
    }
  }
};

export default httpLayer;