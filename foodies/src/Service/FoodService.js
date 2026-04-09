import axios from "axios";

const API_URL = 'http://localhost:8080/api/foods';

export const fetchFoodList = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching food List:', error);
        throw error;
    }
}

export const fetchFoodDetails = async (id) => {
    try {
        // Template literal use karein taaki URL sahi bane: http://localhost:8080/api/foods/123
        const response = await axios.get(`${API_URL}/${id}`); 
        return response.data;
    } catch (error) {
        console.error('Error fetching food details:', error);
        throw error;
    }
}