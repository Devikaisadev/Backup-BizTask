const API_BASE_URL = 'http://localhost:5000/api';

const parseJsonSafe = async (response) => {
  try {
    return await response.json();
  } catch {
    return {};
  }
};

const headers = (token, json = false) => ({
  ...(json ? { 'Content-Type': 'application/json' } : {}),
  Authorization: `Bearer ${token}`,
});

export const fetchMyDailyReports = async (token) => {
  const res = await fetch(`${API_BASE_URL}/daily-reports/me`, {
    headers: headers(token),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load daily work reports.');
  }
  return data.reports || [];
};

export const submitDailyReport = async (token, payload) => {
  const res = await fetch(`${API_BASE_URL}/daily-reports`, {
    method: 'POST',
    headers: headers(token, true),
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to submit daily work report.');
  }
  return data;
};

export const fetchAllDailyReports = async (token) => {
  const res = await fetch(`${API_BASE_URL}/daily-reports`, {
    headers: headers(token),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load daily work reports.');
  }
  return data.reports || [];
};
