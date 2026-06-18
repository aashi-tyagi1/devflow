export const LANG_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  C: "#555555",
  "C++": "#f34b7d",
  Rust: "#dea584",
  Go: "#00add8",
  Java: "#b07219",
  Ruby: "#701516",
  Swift: "#fa7343",
  Kotlin: "#a97bff",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  PHP: "#4f5d95",
  Dart: "#00b4ab",
  Lua: "#000080",
  Perl: "#0298c3",
  R: "#198ce7",
  Scala: "#c22d40",
  Haskell: "#5e5086",
  Elixir: "#6e4a7e",
  Vim: "#199f4b",
};

// Turns 182000 → "182K", 1200 → "1.2K", 800 → "800"
export function formatCount(n) {
  if (!n && n !== 0) return "0";
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
  return String(n);
}

// "2024-01-15" → "Jan 15"
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Pick the most-used language across repos
export function getTopLanguage(repos) {
  const map = {};
  repos.forEach((r) => {
    if (r.language) map[r.language] = (map[r.language] || 0) + 1;
  });
  return Object.entries(map).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
}

// Build { lang: count } map from repos
export function buildLangMap(repos) {
  const map = {};
  repos.forEach((r) => {
    if (r.language) map[r.language] = (map[r.language] || 0) + 1;
  });
  return map;
}

// Convert ISO date to relative time string ("2h ago", "3d ago")
export function timeAgo(dateStr) {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = now - then;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  if (weeks < 4) return `${weeks}w ago`;
  return formatDate(dateStr);
}

// Parse raw GitHub events into display-friendly format
export function parseGitHubEvents(events) {
  if (!events || !Array.isArray(events)) return [];

  return events
    .map((event) => {
      const repo = event.repo?.name?.split("/")[1] || event.repo?.name || "unknown";
      const time = timeAgo(event.created_at);
      let type = "commit";
      let msg = "";

      switch (event.type) {
        case "PushEvent": {
          const commits = event.payload?.commits || [];
          const count = commits.length;
          msg = count > 0
            ? commits[0].message?.split("\n")[0] || "Pushed commits"
            : "Pushed commits";
          if (count > 1) msg = `${msg} (+${count - 1} more)`;
          type = "commit";
          break;
        }
        case "PullRequestEvent": {
          const action = event.payload?.action || "opened";
          const title = event.payload?.pull_request?.title || "Pull request";
          msg = `${action}: ${title}`;
          type = "pr";
          break;
        }
        case "IssuesEvent": {
          const action = event.payload?.action || "opened";
          const title = event.payload?.issue?.title || "Issue";
          msg = `${action}: ${title}`;
          type = "issue";
          break;
        }
        case "CreateEvent": {
          const refType = event.payload?.ref_type || "repository";
          const ref = event.payload?.ref || "";
          msg = ref ? `Created ${refType}: ${ref}` : `Created ${refType}`;
          type = "create";
          break;
        }
        case "DeleteEvent": {
          const refType = event.payload?.ref_type || "branch";
          const ref = event.payload?.ref || "";
          msg = `Deleted ${refType}: ${ref}`;
          type = "delete";
          break;
        }
        case "WatchEvent":
          msg = "Starred this repository";
          type = "star";
          break;
        case "ForkEvent":
          msg = `Forked to ${event.payload?.forkee?.full_name || "fork"}`;
          type = "fork";
          break;
        case "IssueCommentEvent": {
          const title = event.payload?.issue?.title || "issue";
          msg = `Commented on: ${title}`;
          type = "comment";
          break;
        }
        case "ReleaseEvent": {
          const tag = event.payload?.release?.tag_name || "release";
          msg = `Published release: ${tag}`;
          type = "release";
          break;
        }
        default:
          msg = event.type?.replace("Event", "") || "Activity";
          type = "other";
          break;
      }

      return { type, repo, msg, time, created_at: event.created_at };
    })
    .filter((e) => e.msg);
}

// Build heatmap data from events — 26 weeks (182 days)
export function buildHeatmapData(events) {
  // Count events per day
  const dayCounts = {};
  if (events && Array.isArray(events)) {
    events.forEach((event) => {
      const date = new Date(event.created_at || event.time).toISOString().split("T")[0];
      dayCounts[date] = (dayCounts[date] || 0) + 1;
    });
  }

  // Build 182-day array (26 weeks) ending today
  const today = new Date();
  const cells = [];
  for (let i = 181; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const count = dayCounts[key] || 0;
    cells.push({ date: key, count });
  }

  // Find max for normalization
  const maxCount = Math.max(...cells.map((c) => c.count), 1);

  return cells.map((cell) => {
    const intensity = cell.count / maxCount;
    let alpha = 0.05; // empty
    if (cell.count > 0) {
      if (intensity < 0.25) alpha = 0.2;
      else if (intensity < 0.5) alpha = 0.4;
      else if (intensity < 0.75) alpha = 0.65;
      else alpha = 1;
    }
    return { ...cell, alpha };
  });
}

export const DEMO_USER = {
  login: "torvalds",
  name: "Linus Torvalds",
  avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4",
  bio: "Just for fun",
  location: "Portland, OR",
  public_repos: 8,
  followers: 220000,
  following: 0,
  created_at: "2011-09-04T10:00:00Z",
  html_url: "https://github.com/torvalds",
};

export const DEMO_REPOS = [
  { id: 1, name: "linux", description: "Linux kernel source tree", stargazers_count: 180000, forks_count: 55000, language: "C", updated_at: "2024-01-15", watchers_count: 8900 },
  { id: 2, name: "subsurface", description: "Subsurface dive log program", stargazers_count: 2100, forks_count: 560, language: "C++", updated_at: "2024-01-10", watchers_count: 120 },
  { id: 3, name: "uemacs", description: "Torvalds uEmacs fork", stargazers_count: 1800, forks_count: 410, language: "C", updated_at: "2023-12-20", watchers_count: 90 },
  { id: 4, name: "wsl2-linux-kernel", description: "WSL2 Linux kernel source", stargazers_count: 7200, forks_count: 890, language: "C", updated_at: "2024-01-08", watchers_count: 340 },
  { id: 5, name: "test-tlb", description: "TLB shootdown test", stargazers_count: 560, forks_count: 78, language: "C", updated_at: "2023-11-15", watchers_count: 45 },
  { id: 6, name: "pesconvert", description: "Convert pes embroidery format", stargazers_count: 180, forks_count: 40, language: "C", updated_at: "2023-09-10", watchers_count: 20 },
];

export const DEMO_ACTIVITY = [
  { type: "commit", repo: "linux", msg: "Merge tag 'net-6.8-rc3'", time: "2h ago" },
  { type: "pr", repo: "linux", msg: "Pull request merged: Fix race condition", time: "5h ago" },
  { type: "issue", repo: "subsurface", msg: "Opened issue: GPS import fails", time: "1d ago" },
  { type: "commit", repo: "wsl2-linux-kernel", msg: "Update WSL2 to 6.1.75", time: "1d ago" },
  { type: "commit", repo: "linux", msg: "net: fix kernel oops in mcast", time: "2d ago" },
  { type: "pr", repo: "linux", msg: "Accepted: ARM64 performance fix", time: "3d ago" },
  { type: "commit", repo: "uemacs", msg: "Fix buffer overflow in display", time: "4d ago" },
];
