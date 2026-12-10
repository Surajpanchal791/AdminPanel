const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const USERS_API = `${BASE_URL}/users`;

export async function fetchUsers() {
  const token = sessionStorage.getItem("accessToken");

  if (!token) {
    throw new Error("Authentication token not found. Please log in.");
  }

  const response = await fetch(USERS_API, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch users");
  }

  return result;
}
