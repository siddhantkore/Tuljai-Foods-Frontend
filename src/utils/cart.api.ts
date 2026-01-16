import axios from 'axios';
import { API_BASE_URL } from '../config';

const API_BASE = API_BASE_URL;

const getToken = () => sessionStorage.getItem('token');

export const getServerCart = async () => {
  const token = getToken();
  if (!token) return null;
  const res = await axios.get(`${API_BASE}/api/cart`, { headers: { Authorization: `Bearer ${token}` } });
  return res.data.data;
};

export const mergeServerCart = async (items: Array<{ id: number; quantity: number }>) => {
  const token = getToken();
  if (!token) return null;
  const res = await axios.post(`${API_BASE}/api/cart/merge`, { items }, { headers: { Authorization: `Bearer ${token}` } });
  return res.data.data;
};

export const addOrUpdateServerCartItem = async (productId: number, quantity = 1) => {
  const token = getToken();
  if (!token) return null;
  const res = await axios.post(`${API_BASE}/api/cart/items`, { productId, quantity }, { headers: { Authorization: `Bearer ${token}` } });
  return res.data.data;
};
