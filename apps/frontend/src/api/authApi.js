const API_URL = "http://localhost:3000";

export async function login({ authCode, password }) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ authCode, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Ошибка авторизации");
  }

  // backend возвращает { token, refreshToken }
  return data;
}
