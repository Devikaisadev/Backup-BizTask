import { API_BASE_URL as ROOT_API_BASE_URL } from '../config/api';
const API_BASE_URL = `${ROOT_API_BASE_URL}/content`;

const request = async (token, path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) throw new Error(data.message || `Content API request failed (HTTP ${response.status}).`);
  return data;
};

export const fetchContentItems = (token) => request(token, '');
export const createContentItem = (token, item) => request(token, '', { method: 'POST', body: JSON.stringify(item) });
export const updateContentItem = (token, item) => request(token, `/${encodeURIComponent(item.id)}`, { method: 'PUT', body: JSON.stringify(item) });
export const updateContentStatus = (token, id, status) => request(token, `/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
export const decideContentApproval = (token, id, decision) => request(token, `/${encodeURIComponent(id)}/approval`, { method: 'PATCH', body: JSON.stringify({ decision }) });
export const deleteContentItem = (token, id) => request(token, `/${encodeURIComponent(id)}`, { method: 'DELETE' });
