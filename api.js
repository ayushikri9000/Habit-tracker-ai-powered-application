import axios from 'axios';
import { todayStr } from './utils/date.js';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });

export const errMsg = (err) =>
  err?.response?.data?.message ||
  (err?.request ? 'Cannot reach the server. Is the backend running?' : err?.message) ||
  'Something went wrong';

// The browser's local date is sent so "today" is correct in the user's own time zone.
export const completeHabit = (id) => api.post(`/habits/${id}/complete`, { date: todayStr() });
export const undoHabit = (id) => api.delete(`/habits/${id}/complete`, { params: { date: todayStr() } });

export default api;
