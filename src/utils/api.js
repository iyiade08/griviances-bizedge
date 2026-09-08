const BASE_URL = "https://bizedge-grievances-api.onrender.com";

const getAccessToken = async () => {
  const res = await fetch(`${BASE_URL}/api/v1/auth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "bob", password: "demo-password-1" }),
  });
  if (!res.ok) {
    throw new Error("Failed to authenticate");
  }

  const data = await res.json();
  return data.access;
};

export { BASE_URL, getAccessToken };

export const getEmployees = async (search = "") => {
  const token = await getAccessToken();
  const res = await fetch(
    `${BASE_URL}/api/v1/app/employees?search=${encodeURIComponent(search)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
  if (!res.ok) {
    throw new Error("Error getting employee");
  }
  const json = await res.json();
  console.log("Employee search results:", json.data);
  return json.data;
};
export const getCurrentUser = async () => {
  const token = await getAccessToken();
  const res = await fetch(`${BASE_URL}/api/v1/auth/me/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch current user");
  }
  return res.json();
};
