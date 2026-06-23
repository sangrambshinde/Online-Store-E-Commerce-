// src/services/cartService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const getCart = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/cart/${userId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching cart:', error);
        return [];
    }
};

export const addToCart = async (cartItem) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/cart/add`, cartItem);
        return response.data;
    } catch (error) {
        console.error('Error adding to cart:', error);
        return null;
    }
};

export const updateCartItem = async (id, cartItem) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/cart/update/${id}`, cartItem);
        return response.data;
    } catch (error) {
        console.error('Error updating cart:', error);
        return null;
    }
};

export const removeFromCart = async (userId, productId) => {
    try {
        await axios.delete(`${API_BASE_URL}/cart/remove/${userId}/${productId}`);
        return true;
    } catch (error) {
        console.error('Error removing from cart:', error);
        return false;
    }
};

export const clearCart = async (userId) => {
    try {
        await axios.delete(`${API_BASE_URL}/cart/clear/${userId}`);
        return true;
    } catch (error) {
        console.error('Error clearing cart:', error);
        return false;
    }
};