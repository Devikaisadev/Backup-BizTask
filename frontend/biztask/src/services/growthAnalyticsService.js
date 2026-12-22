const API_BASE_URL = 'http://localhost:5000/api';

export const fetchGrowthAnalytics = async (token) => {
  const response = await fetch(`${API_BASE_URL}/growth-analytics`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) throw new Error(data.message || `Growth Analytics API failed (HTTP ${response.status}).`);
  return data.analytics;
};
