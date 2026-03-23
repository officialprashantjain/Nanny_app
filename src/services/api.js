import { API_BASE_URL as BASE_URL } from '../constants/config';

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    const errorMsg = data.error || data.message || "Unknown error";
    if (
      errorMsg.toLowerCase().includes("session expired") || 
      errorMsg.toLowerCase().includes("log in again") ||
      errorMsg.toLowerCase().includes("user not found") ||
      errorMsg.toLowerCase().includes("token missing") ||
      errorMsg.toLowerCase().includes("invalid token")
    ) {
      console.warn("API: Session invalid detected globally:", errorMsg);
    }
    throw { response: { data, status: response.status } };
  }
  return { data, status: response.status };
};

const api = {
  get: async (url, headers = {}) => {
    console.log(`API GET: ${url}`, { headers });
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout
    try {
      const res = await fetch(`${BASE_URL}${url}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      return handleResponse(res);
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  },
  post: async (url, body, headers = {}) => {
    console.log(`API POST: ${url}`, { body, headers });
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout
    try {
      const res = await fetch(`${BASE_URL}${url}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      return handleResponse(res);
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  },
};

export default api;
