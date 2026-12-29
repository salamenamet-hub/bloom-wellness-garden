
const API_URL =
  process.env.REACT_APP_API_URL || "https://bloom-wellness-garden.onrender.com/api";

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("bloom-token")}`
});

const jsonHeaders = () => ({
  ...authHeaders(),
  "Content-Type": "application/json"
});

const readResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed.");
  }

  return data;
};

// AUTHENTICATION
export const signup = async (userData) => {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });

  return readResponse(response);
};

export const login = async (credentials) => {
  const data = await readResponse(
    await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials)
    })
  );

  localStorage.setItem("bloom-token", data.token);
  localStorage.setItem("bloom-user", JSON.stringify(data.user));

  return data;
};

// JOURNAL
export const getJournalEntries = async () => {
  return readResponse(
    await fetch(`${API_URL}/journal`, {
      headers: authHeaders()
    })
  );
};

export const createJournalEntry = async (entry) => {
  return readResponse(
    await fetch(`${API_URL}/journal`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(entry)
    })
  );
};

export const updateJournalEntry = async (id, entry) => {
  return readResponse(
    await fetch(`${API_URL}/journal/${id}`, {
      method: "PUT",
      headers: jsonHeaders(),
      body: JSON.stringify(entry)
    })
  );
};

export const deleteJournalEntry = async (id) => {
  return readResponse(
    await fetch(`${API_URL}/journal/${id}`, {
      method: "DELETE",
      headers: authHeaders()
    })
  );
};

// WELLNESS PROGRESS
export const getWellnessProgress = async () => {
  return readResponse(
    await fetch(`${API_URL}/progress`, {
      headers: authHeaders()
    })
  );
};

export const saveWellnessProgress = async (progress) => {
  return readResponse(
    await fetch(`${API_URL}/progress`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(progress)
    })
  );
};

// ADMIN
export const getPendingUsers = async () => {
  return readResponse(
    await fetch(`${API_URL}/admin/pending-users`, {
      headers: authHeaders()
    })
  );
};

export const updateUserStatus = async (id, status) => {
  return readResponse(
    await fetch(`${API_URL}/admin/users/${id}/status`, {
      method: "PATCH",
      headers: jsonHeaders(),
      body: JSON.stringify({ status })
    })
  );
};
