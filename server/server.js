import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // loads .env variables

const app = express(); // starts server app
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
})); // frontend<->backend communication allowed

const PORT = 8000;

// GitHub token (from .env) — optional, works without but has lower rate limit
let GITHUB_TOKEN = process.env.GITHUB_TOKEN;
let headers = {
  "User-Agent": "dev-flow-app",
  "Accept": "application/vnd.github.v3+json",
};

// Validate GitHub token on startup
async function validateToken() {
  if (!GITHUB_TOKEN) {
    console.log("⚠️  No GITHUB_TOKEN set — using unauthenticated requests (60 req/hr limit)");
    return;
  }
  try {
    const res = await fetch("https://api.github.com/rate_limit", {
      headers: { ...headers, Authorization: `token ${GITHUB_TOKEN}` },
    });
    if (res.ok) {
      headers["Authorization"] = `token ${GITHUB_TOKEN}`;
      console.log(`🔑 GitHub token is valid`);
    } else {
      console.log(`⚠️  GitHub token is invalid (${res.status}) — using unauthenticated mode`);
      GITHUB_TOKEN = null;
    }
  } catch {
    console.log("⚠️  Could not validate token — using unauthenticated mode");
    GITHUB_TOKEN = null;
  }
}


// Helper: fetch with error details
async function ghFetch(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    const body = await response.text().catch(() => "");
    console.error(`GitHub API ${response.status} for ${url}: ${body.slice(0, 200)}`);
    const err = new Error(`GitHub API returned ${response.status}`);
    err.status = response.status;
    throw err;
  }
  return response.json();
}

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

//  Route 1: Get user
app.get("/api/github/user/:username", async (req, res) => {
  try {
    const data = await ghFetch(`https://api.github.com/users/${req.params.username}`);
    res.json(data);
  } catch (error) {
    const status = error.status === 404 ? 404 : 500;
    res.status(status).json({ error: status === 404 ? "User not found" : "Failed to fetch user" });
  }
});

//  Route 2: Get repos
app.get("/api/github/repos/:username", async (req, res) => {
  try {
    const data = await ghFetch(`https://api.github.com/users/${req.params.username}/repos`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch repos" });
  }
});

// Route 3: Combined — user + repos + events
app.get("/api/devflow/:username", async (req, res) => {
  try {
    const username = req.params.username;

    // Fetch user first to validate existence
    let user;
    try {
      user = await ghFetch(`https://api.github.com/users/${username}`);
    } catch (err) {
      if (err.status === 404) {
        return res.status(404).json({ error: "User not found" });
      }
      throw err;
    }

    // Fetch repos and events in parallel — don't fail if these error
    let repos = [];
    let events = [];

    try {
      repos = await ghFetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    } catch (err) {
      console.error(`Failed to fetch repos for ${username}:`, err.message);
    }

    try {
      events = await ghFetch(`https://api.github.com/users/${username}/events/public?per_page=100`);
    } catch (err) {
      console.error(`Failed to fetch events for ${username}:`, err.message);
    }

    res.json({ user, repos, events });
  } catch (error) {
    console.error("Combined route error:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

// Route 4: Events only (standalone)
app.get("/api/devflow/:username/events", async (req, res) => {
  try {
    const data = await ghFetch(`https://api.github.com/users/${req.params.username}/events/public?per_page=100`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});
// Start server after validating token
validateToken().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
});
