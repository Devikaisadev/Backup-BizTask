import { API_BASE_URL } from '../config/api';

const parseJsonSafe = async (response) => {
  try {
    return await response.json();
  } catch {
    return {};
  }
};

const buildAuthHeaders = (token, includeJson = false) => ({
  ...(includeJson ? { 'Content-Type': 'application/json' } : {}),
  Authorization: `Bearer ${token}`,
});

export const fetchTasks = async (token) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'GET',
    headers: buildAuthHeaders(token),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to load tasks.');
  }
  return data.tasks || [];
};

export const createTask = async (token, payload) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: buildAuthHeaders(token, true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to create task.');
  }
  return data.task;
};

export const updateTask = async (token, taskId, payload) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${encodeURIComponent(taskId)}`, {
    method: 'PATCH',
    headers: buildAuthHeaders(token, true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to update task.');
  }
  return data.task;
};

export const submitClientTaskReview = async (token, taskId, payload) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${encodeURIComponent(taskId)}/client-review`, {
    method: 'PATCH',
    headers: buildAuthHeaders(token, true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data.success) throw new Error(data.message || 'Unable to save client feedback.');
  return data.task;
};

export const deleteTask = async (token, taskId) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${encodeURIComponent(taskId)}`, {
    method: 'DELETE',
    headers: buildAuthHeaders(token),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to delete task.');
  }
  return data;
};
