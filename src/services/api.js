const BASE_URL = "http://localhost:8000"; //link to backend

// Combined fetch: returns { user, repos, events }
export const fetchDevFlow = async (username) => {
  const res = await fetch(`${BASE_URL}/api/devflow/${username}`);

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "User not found");
  }

  return res.json();
};

// Standalone user fetch (aligned with backend route)
export const getUser = async (username) => {
  const res = await fetch(`${BASE_URL}/api/github/user/${username}`);
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
};

// Standalone repos fetch (aligned with backend route)
export const searchRepos = async (username) => {
  const res = await fetch(`${BASE_URL}/api/github/repos/${username}`);
  if (!res.ok) throw new Error("Failed to fetch repos");
  return res.json();
};
