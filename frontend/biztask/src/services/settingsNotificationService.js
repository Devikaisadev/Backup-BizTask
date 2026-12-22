import { API_BASE_URL as API } from '../config/api';

async function request(path, token, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed.');
  return data;
}

export const fetchMySettings = async (token) => (await request('/settings/me', token)).settings;
export const saveMySettings = async (token, settings) => (await request('/settings/me', token, { method: 'PATCH', body: JSON.stringify(settings) })).settings;
export const fetchNotifications = async (token, params = {}) => request(`/notifications?${new URLSearchParams({ limit: '50', ...params })}`, token);
export const fetchUnreadNotificationCount = async (token) => (await request('/notifications/unread-count', token)).count;
export const markNotificationsRead = (token) => request('/notifications/read-all', token, { method: 'PATCH' });
export const updateNotificationRead = (token, id, read = true) => request(`/notifications/${encodeURIComponent(id)}/${read ? 'read' : 'unread'}`, token, { method: 'PATCH' });
export const deleteNotification = (token, id) => request(`/notifications/${encodeURIComponent(id)}`, token, { method: 'DELETE' });

export function mapNotification(item) {
  return { ...item, unread: !item.readAt, category: item.module || item.type, detail: item.body, relatedRecordId: item.entityId, moduleRouteId: item.targetRoute, time: item.timeAgo, iconName: item.targetRoute || 'dashboard' };
}
