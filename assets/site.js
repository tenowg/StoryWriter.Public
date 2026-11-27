// Configure your public repository and community links in one place.
const SITE_CONFIG = {
  githubRepoUrl: "https://github.com/tenowg/StoryWriter.Public",
  discordInviteUrl: "https://discord.gg/hvY3c2T55x",
};

function initGitHubLinks() {
  const repoUrl = SITE_CONFIG.githubRepoUrl.replace(/\/+$/, "");
  const issuesUrl = `${repoUrl}/issues`;
  const newIssueUrl = `${repoUrl}/issues/new`;
  const discordUrl = SITE_CONFIG.discordInviteUrl.replace(/\/+$/, "");

  document.querySelectorAll("[data-github-repo]").forEach((el) => {
    el.setAttribute("href", repoUrl);
  });
  document.querySelectorAll("[data-github-issues]").forEach((el) => {
    el.setAttribute("href", issuesUrl);
  });
  document.querySelectorAll("[data-github-new-issue]").forEach((el) => {
    el.setAttribute("href", newIssueUrl);
  });
  document.querySelectorAll("[data-discord-invite]").forEach((el) => {
    el.setAttribute("href", discordUrl);
  });
}

function initMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function parseGitHubRepo(repoUrl) {
  const match = repoUrl.replace(/\/+$/, "").match(/github\.com\/([^/]+)\/([^/]+)$/i);
  if (!match) return null;
  return { owner: match[1], repo: match[2].replace(/\.git$/i, "") };
}

function createIssueElement(issue) {
  const article = document.createElement("article");
  article.className = "issue-item";
  article.setAttribute("data-issue-item", "");

  const labels = Array.isArray(issue.labels)
    ? issue.labels.map((l) => l.name.toLowerCase())
    : [];
  article.setAttribute("data-labels", labels.join(","));

  const top = document.createElement("div");
  top.className = "issue-top";

  const title = document.createElement("h3");
  title.className = "issue-title";

  const link = document.createElement("a");
  link.href = issue.html_url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = issue.title;
  title.appendChild(link);
  top.appendChild(title);

  const badgeWrap = document.createElement("div");
  badgeWrap.style.display = "flex";
  badgeWrap.style.flexWrap = "wrap";
  badgeWrap.style.gap = "0.4rem";

  const stateBadge = document.createElement("span");
  stateBadge.className = "badge badge-emerald";
  stateBadge.textContent = issue.state === "open" ? "Open" : "Closed";
  badgeWrap.appendChild(stateBadge);

  if (Array.isArray(issue.labels)) {
    issue.labels.slice(0, 3).forEach((label) => {
      const badge = document.createElement("span");
      badge.className = "badge badge-sky";
      badge.textContent = label.name;
      badgeWrap.appendChild(badge);
    });
  }

  top.appendChild(badgeWrap);
  article.appendChild(top);

  const body = document.createElement("p");
  body.className = "card-body";
  const rawBody = (issue.body || "").replace(/\r?\n+/g, " ").trim();
  body.textContent = rawBody.length > 220 ? `${rawBody.slice(0, 217)}...` : rawBody || "No description provided.";
  article.appendChild(body);

  const meta = document.createElement("div");
  meta.className = "issue-meta";
  const dateText = issue.created_at
    ? new Date(issue.created_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
    : "";
  const author = issue.user?.login ? `@${issue.user.login}` : "community";
  meta.textContent = `#${issue.number} • Opened by ${author}${dateText ? ` • ${dateText}` : ""}`;
  article.appendChild(meta);

  return article;
}

function initIssuesPage() {
  const list = document.querySelector("[data-issue-list]");
  if (!list) return;

  const filterGroup = document.querySelector("[data-filter-group]");
  const searchInput = document.querySelector("[data-issue-search]");
  const emptyState = document.querySelector("[data-issues-empty]");
  const statusEl = document.querySelector("[data-issues-status]");

  let activeFilter = "all";
  let query = "";

  function getItems() {
    return Array.from(list.querySelectorAll("[data-issue-item]"));
  }

  function applyFilters() {
    let visibleCount = 0;
    getItems().forEach((item) => {
      const category = (item.getAttribute("data-category") || "").toLowerCase();
      const labels = (item.getAttribute("data-labels") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const text = item.textContent.toLowerCase();

      const matchesCategory =
        activeFilter === "all" ||
        category === activeFilter ||
        labels.includes(activeFilter);
      const matchesQuery = !query || text.includes(query);
      const show = matchesCategory && matchesQuery;

      item.classList.toggle("hidden", !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleCount > 0);
    }
  }

  function bindFilterButtons() {
    const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = (btn.getAttribute("data-filter") || "all").toLowerCase();
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        applyFilters();
      });
    });
  }

  function rebuildLabelFilters(issues) {
    if (!filterGroup) return;
    const labelSet = new Set();
    issues.forEach((issue) => {
      if (Array.isArray(issue.labels)) {
        issue.labels.forEach((l) => {
          if (l.name) labelSet.add(l.name);
        });
      }
    });

    filterGroup.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-btn active";
    allBtn.setAttribute("data-filter", "all");
    allBtn.textContent = "All";
    filterGroup.appendChild(allBtn);

    Array.from(labelSet)
      .sort((a, b) => a.localeCompare(b))
      .forEach((labelName) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-btn";
        btn.setAttribute("data-filter", labelName.toLowerCase());
        btn.textContent = labelName;
        filterGroup.appendChild(btn);
      });

    activeFilter = "all";
    bindFilterButtons();
  }

  async function loadLiveGitHubIssues() {
    const parsed = parseGitHubRepo(SITE_CONFIG.githubRepoUrl);
    if (!parsed || parsed.owner === "OWNER") {
      if (statusEl) {
        statusEl.textContent = "Showing sample items. Set SITE_CONFIG.githubRepoUrl in assets/site.js to load live issues.";
      }
      return;
    }

    try {
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}/issues?state=open&per_page=30`;
      const response = await fetch(apiUrl, {
        headers: { Accept: "application/vnd.github+json" },
      });

      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }

      const data = await response.json();
      const issues = Array.isArray(data) ? data.filter((item) => !item.pull_request) : [];

      list.innerHTML = "";
      issues.forEach((issue) => {
        list.appendChild(createIssueElement(issue));
      });

      rebuildLabelFilters(issues);

      if (statusEl) {
        statusEl.textContent =
          issues.length === 0
            ? `Connected to ${parsed.owner}/${parsed.repo} — there are currently no open issues.`
            : `Showing ${issues.length} open issue${issues.length === 1 ? "" : "s"} from ${parsed.owner}/${parsed.repo}.`;
      }

      applyFilters();
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = `Could not load live issues from GitHub (${err.message}). Showing preview items below—use "Open Full GitHub Issues" to view the live tracker.`;
      }
    }
  }

  bindFilterButtons();

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }

  loadLiveGitHubIssues();

  // Quick GitHub Issue URL builder
  const issueForm = document.querySelector("[data-issue-launcher]");
  if (issueForm) {
    issueForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("issue-title")?.value.trim() || "";
      const area = document.getElementById("issue-area")?.value || "General";
      const details = document.getElementById("issue-details")?.value.trim() || "";
      const repoUrl = SITE_CONFIG.githubRepoUrl.replace(/\/+$/, "");

      const body = [
        `**Area:** ${area}`,
        "",
        "**Description:**",
        details || "_Describe what happened or what you expected._",
      ].join("\n");

      const url = `${repoUrl}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
}

function initTesterForm() {
  const form = document.querySelector("[data-tester-form]");
  if (!form) return;

  const statusBox = document.querySelector("[data-tester-status]");
  const githubBtn = document.querySelector("[data-tester-github-submit]");

  function buildTesterBody() {
    const name = document.getElementById("tester-name")?.value.trim() || "Anonymous";
    const handle = document.getElementById("tester-handle")?.value.trim() || "Not provided";
    const focus = document.getElementById("tester-focus")?.value || "General Story Engine";
    const experience = document.getElementById("tester-experience")?.value.trim() || "Not provided";

    return [
      `**Name / Alias:** ${name}`,
      `**Contact / GitHub Handle:** ${handle}`,
      `**Primary Interest:** ${focus}`,
      "",
      "**Writing / Worldbuilding Background & Notes:**",
      experience,
    ].join("\n");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!statusBox) return;
    const name = document.getElementById("tester-name")?.value.trim() || "Writer";
    statusBox.textContent = `Thanks, ${name}! Your tester profile is ready. Click "Open on GitHub" below to submit your application directly to the public tester intake, or copy your details.`;
    statusBox.classList.remove("hidden");

    if (githubBtn) {
      const repoUrl = SITE_CONFIG.githubRepoUrl.replace(/\/+$/, "");
      const title = `[Tester Application] ${name}`;
      const body = buildTesterBody();
      githubBtn.setAttribute(
        "href",
        `${repoUrl}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
      );
      githubBtn.classList.remove("hidden");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGitHubLinks();
  initMobileNav();
  initIssuesPage();
  initTesterForm();
});
