import { mockUser, mockEmployees, mockDelay } from "./mockData";

const BASE_URL = "https://bizedge-grievances-api.onrender.com";
const USE_MOCK_DATA = true; // 🔁 flip to false once backend DB is restored

let cachedToken = null;
let tokenPromise = null;

const getAccessToken = async (forceRefresh = false) => {
  if (USE_MOCK_DATA) return "mock-token";

  if (forceRefresh) {
    cachedToken = null;
  }

  if (cachedToken) return cachedToken;

  if (!tokenPromise) {
    tokenPromise = fetch(`${BASE_URL}/api/v1/auth/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "bob", password: "demo-password-1" }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to authenticate");
        return res.json();
      })
      .then((data) => {
        cachedToken = data.access;
        return cachedToken;
      })
      .finally(() => {
        tokenPromise = null;
      });
  }

  return tokenPromise;
};

export { BASE_URL, getAccessToken, USE_MOCK_DATA };

export const getEmployees = async (search = "") => {
  if (USE_MOCK_DATA) {
    const getEmployeeName = (employee) =>
      employee.full_name ||
      employee.name ||
      `${employee.first_name || ""} ${employee.last_name || ""}`.trim();

    const filtered = mockEmployees.filter((e) =>
      getEmployeeName(e).toLowerCase().includes(search.toLowerCase()),
    );
    return mockDelay(filtered);
  }

  let token = await getAccessToken();

  let res = await fetch(
    `${BASE_URL}/api/v1/app/employees?search=${encodeURIComponent(search)}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (res.status === 401) {
    token = await getAccessToken(true);
    res = await fetch(
      `${BASE_URL}/api/v1/app/employees?search=${encodeURIComponent(search)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
  }

  if (!res.ok) {
    throw new Error("Error getting employee");
  }

  const json = await res.json();
  console.log("Employee search results:", json.data);
  return json.data;
};

export const getCurrentUser = async () => {
  if (USE_MOCK_DATA) return mockDelay(mockUser);

  let token = await getAccessToken();

  let res = await fetch(`${BASE_URL}/api/v1/auth/me/`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    token = await getAccessToken(true);
    res = await fetch(`${BASE_URL}/api/v1/auth/me/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  if (!res.ok) {
    throw new Error("Failed to fetch current user");
  }

  return res.json();
};
