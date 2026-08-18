import { GITHUB_USERNAME } from "@/constants/site";

/**
 * Server-side GitHub data - profile stats, contribution heatmap, language
 * breakdown, and recent engineering ACTIVITY (commits). Repositories are
 * intentionally NOT surfaced here; production projects live in the Projects
 * section. Fetched with a 1-hour ISR cache and wrapped so a network failure
 * degrades gracefully. Set GITHUB_TOKEN for higher rate limits (optional).
 */

export interface LanguageStat {
  name: string;
  percent: number;
}

export interface ContribDay {
  date: string;
  count: number;
  level: number; // 0–4
}

export interface ActivityItem {
  repo: string; // short repo name
  message: string; // human-readable activity, e.g. "Pushed to main"
  url: string;
  when: string; // relative time, e.g. "3 hours ago"
  kind: "push" | "create" | "release" | "pr";
}

export interface GitHubData {
  ok: boolean;
  profile: {
    name: string;
    login: string;
    avatar: string;
    followers: number;
    following: number;
    publicRepos: number;
  } | null;
  languages: LanguageStat[];
  weeks: (ContribDay | null)[][];
  totalContributions: number;
  activity: ActivityItem[];
}

const EMPTY: GitHubData = {
  ok: false,
  profile: null,
  languages: [],
  weeks: [],
  totalContributions: 0,
  activity: [],
};

function authHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function ghFetch<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: authHeaders(), next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface RawRepo {
  name: string;
  language: string | null;
  fork: boolean;
  archived: boolean;
}

interface RawProfile {
  name: string | null;
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
}

interface RawEvent {
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    ref?: string;
    ref_type?: string;
    head?: string;
    action?: string;
    release?: { tag_name?: string; html_url?: string };
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Turn a raw GitHub event into a human activity line (or null to skip). */
function describeEvent(
  e: RawEvent
): { kind: ActivityItem["kind"]; message: string; url: string } | null {
  const full = e.repo.name;
  const repoUrl = `https://github.com/${full}`;
  switch (e.type) {
    case "PushEvent": {
      const branch = (e.payload.ref ?? "").replace("refs/heads/", "") || "main";
      return {
        kind: "push",
        message: `Pushed to ${branch}`,
        url: e.payload.head ? `${repoUrl}/commit/${e.payload.head}` : `${repoUrl}/commits/${branch}`,
      };
    }
    case "CreateEvent": {
      const rt = e.payload.ref_type;
      if (rt === "repository") return { kind: "create", message: "Created repository", url: repoUrl };
      return { kind: "create", message: `Created ${rt ?? "branch"} ${e.payload.ref ?? ""}`.trim(), url: repoUrl };
    }
    case "ReleaseEvent":
      return {
        kind: "release",
        message: `Released ${e.payload.release?.tag_name ?? ""}`.trim(),
        url: e.payload.release?.html_url ?? repoUrl,
      };
    case "PullRequestEvent":
      return { kind: "pr", message: `${cap(e.payload.action ?? "updated")} a pull request`, url: repoUrl };
    default:
      return null;
  }
}

function relTime(iso: string): string {
  const then = new Date(iso).getTime();
  const s = Math.max(1, Math.floor((Date.now() - then) / 1000));
  const units: [number, string][] = [
    [31536000, "year"],
    [2592000, "month"],
    [604800, "week"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ];
  for (const [sec, name] of units) {
    const v = Math.floor(s / sec);
    if (v >= 1) return `${v} ${name}${v > 1 ? "s" : ""} ago`;
  }
  return "just now";
}

function toWeeks(days: ContribDay[]): (ContribDay | null)[][] {
  if (days.length === 0) return [];
  const weeks: (ContribDay | null)[][] = [];
  let week: (ContribDay | null)[] = new Array(new Date(days[0].date).getUTCDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  return weeks;
}

export async function getGitHubData(): Promise<GitHubData> {
  const [profile, repos, contrib, events] = await Promise.all([
    ghFetch<RawProfile>(`https://api.github.com/users/${GITHUB_USERNAME}`),
    ghFetch<RawRepo[]>(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
    ),
    ghFetch<{ contributions: ContribDay[] }>(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
    ),
    ghFetch<RawEvent[]>(
      `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=40`
    ),
  ]);

  if (!profile && !repos) return EMPTY;

  // Language share by primary-language repo count (real projects only).
  const cleanRepos = (repos ?? []).filter((r) => !r.fork && !r.archived);
  const langCount = new Map<string, number>();
  for (const r of cleanRepos) {
    if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);
  }
  const totalLang = [...langCount.values()].reduce((a, b) => a + b, 0) || 1;
  const languages: LanguageStat[] = [...langCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, n]) => ({ name, percent: Math.round((n / totalLang) * 100) }));

  const contribDays = (contrib?.contributions ?? []).slice(-371);
  const weeks = toWeeks(contribDays);
  const totalContributions = contribDays.reduce((s, d) => s + d.count, 0);

  // Recent engineering activity - pushes, repo creations, releases, PRs.
  const activity: ActivityItem[] = (events ?? [])
    .map((e) => {
      const d = describeEvent(e);
      if (!d) return null;
      return {
        repo: e.repo.name.split("/")[1] ?? e.repo.name,
        message: d.message,
        url: d.url,
        when: relTime(e.created_at),
        kind: d.kind,
      };
    })
    .filter((x): x is ActivityItem => x !== null)
    .slice(0, 6);

  return {
    ok: true,
    profile: profile
      ? {
          name: profile.name ?? profile.login,
          login: profile.login,
          avatar: profile.avatar_url,
          followers: profile.followers,
          following: profile.following,
          publicRepos: profile.public_repos,
        }
      : null,
    languages,
    weeks,
    totalContributions,
    activity,
  };
}
