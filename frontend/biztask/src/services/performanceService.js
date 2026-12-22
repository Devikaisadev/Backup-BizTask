const API_BASE_URL = 'http://localhost:5000/api';

const parseJsonSafe = async (response) => {
  try {
    return await response.json();
  } catch {
    return {};
  }
};

const headers = (token) => ({
  Authorization: `Bearer ${token}`,
});

export const fetchLeaderboard = async (token, period = 'monthly') => {
  const res = await fetch(
    `${API_BASE_URL}/performance/leaderboard?period=${encodeURIComponent(period)}`,
    { headers: headers(token) },
  );
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load performance leaderboard.');
  }
  return data;
};

export const fetchMyPerformance = async (token) => {
  const res = await fetch(`${API_BASE_URL}/performance/me`, {
    headers: headers(token),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load personal performance.');
  }
  return data;
};
