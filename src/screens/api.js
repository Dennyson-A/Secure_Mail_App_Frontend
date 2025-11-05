import axios from 'axios';

// Base URL for your Django backend (replace with your actual IP and port)
const BASE_URL = 'http://127.0.0.1:8000/api/';


// Function to make POST requests
export const postRequest = async (endpoint, data, token) => {
  try {
    const response = await axios.post(`${BASE_URL}${endpoint}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data; // Return the response data
  } catch (error) {
    console.error("Error in POST request:", error.response || error);
    throw error; // Rethrow the error for the calling function to handle
  }
};

// Function to make GET requests
export const getRequest = async (endpoint, token) => {
  try {
    const response = await axios.get(`${BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data; // Return the response data
  } catch (error) {
    console.error("Error in GET request:", error.response || error);
    throw error; // Rethrow the error for the calling function to handle
  }
};
