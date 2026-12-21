
const API_BASE_URL = 'http://localhost:5000/api';

export async function loginUser({ email, password, role }) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password, role }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Login failed.');
  }

  return {
    token: data.token,
    user: data.user,
    role: data.user.role,
    mustChangePassword: data.user.mustChangePassword,
  };
}
export async function changeUserPassword({
  currentPassword,
  newPassword,
  session,
}) {
  const response = await fetch(
    `${API_BASE_URL}/auth/change-password`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        currentPassword,
        newPassword,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Password change failed.');
  }

  return data;
}