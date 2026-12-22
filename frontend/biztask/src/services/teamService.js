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

export const fetchMyTeam = async (token) => {
  const res = await fetch(`${API_BASE_URL}/teams/my-team`, {
    headers: headers(token),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load team details.');
  }
  return data;
};

export const fetchTeams = async (token) => {
  const res = await fetch(`${API_BASE_URL}/teams`, {
    headers: headers(token),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to load teams.');
  }
  return data.teams || [];
};
