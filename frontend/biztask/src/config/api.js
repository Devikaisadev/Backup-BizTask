const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1', '0.0.0.0']);

function isLocalRuntime() {
  if (typeof window === 'undefined') {
    return Boolean(import.meta.env.DEV);
  }
  const host = window.location.hostname;
  return LOCAL_HOSTNAMES.has(host) || host.endsWith('.local');
}

const localApiUrl = (
  import.meta.env.VITE_LOCAL_API_BASE_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

const prodApiUrl = (
  import.meta.env.VITE_API_BASE_URL || 'https://backup-biztask.onrender.com/api'
).replace(/\/+$/, '');

export const API_BASE_URL = isLocalRuntime() ? localApiUrl : prodApiUrl;
