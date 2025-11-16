const API_URL = "http://localhost:3000";

// --- AUTH ---
export async function login(authCode, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ authCode, password }),
  });

  return await response.json();
}

// --- STATE ---
export async function getState(token) {
  const response = await fetch(`${API_URL}/api/state`, {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  return await response.json();
}

export async function getDepartments(token) {
  const response = await fetch(`${API_URL}/api/state/departments`, {
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  return await response.json();
}

// --- CHAT ---
export async function sendChatMessage(token, { user_input, options, chat_id }) {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ user_input, options, chat_id }),
  });

  return await response.json();
}
