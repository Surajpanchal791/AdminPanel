const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const LOGIN_API = `${BASE_URL}/login`;

export async function loginAdmin(email, password) {
  const response = await fetch(LOGIN_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const result = await response.json();

  if (!response.ok || result.status !== true) {
    throw new Error(result.message || "Login failed");
  }

  return result.data;
}
