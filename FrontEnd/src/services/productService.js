// src/services/productService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const getProducts = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/all`);
        return response.data;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};

export const getProductById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
};

export const getProductsByCategory = async (category) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/category/${category}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching products by category:', error);
        return [];
    }
};

export const getSaleProducts = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/sale`);
        return response.data;
    } catch (error) {
        console.error('Error fetching sale products:', error);
        return [];
    }
};

export const searchProducts = async (query) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/search?query=${query}`);
        return response.data;
    } catch (error) {
        console.error('Error searching products:', error);
        return [];
    }
};