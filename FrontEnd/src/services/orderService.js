// src/services/orderService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const getOrders = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/orders/${userId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
};

export const createOrder = async (order) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/orders/create`, order);
        return response.data;
    } catch (error) {
        console.error('Error creating order:', error);
        return null;
    }
};

export const updateOrderStatus = async (id, status) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/orders/update-status/${id}?status=${status}`);
        return response.data;
    } catch (error) {
        console.error('Error updating order:', error);
        return null;
    }
};