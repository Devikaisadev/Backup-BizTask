import { API_BASE_URL } from '../config/api';

const request = async (token, path = '', options = {}) => {
  const response = await fetch(`${API_BASE_URL}/client-work-requests${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) throw new Error(data.message || `Work Request API failed (HTTP ${response.status}).`);
  return data;
};

export const fetchClientWorkRequests = async (token) => (await request(token)).requests || [];
export const createClientWorkRequest = async (token, payload) => (await request(token, '', { method: 'POST', body: JSON.stringify(payload) })).request;
export const updateClientWorkRequest = async (token, id, payload) => (await request(token, `/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(payload) })).request;
export const deleteClientWorkRequest = (token, id) => request(token, `/${encodeURIComponent(id)}`, { method: 'DELETE' });
