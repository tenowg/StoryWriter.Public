// Configure your public GitHub repository URL in one place.
const SITE_CONFIG = {
  githubRepoUrl: "https://github.com/tenowg/StoryWriter.Public",
};

function initGitHubLinks() {
  const repoUrl = SITE_CONFIG.githubRepoUrl.replace(/\/+$/, "");
  const issuesUrl = `${repoUrl}/issues`;
  const newIssueUrl = `${repoUrl}/issues/new`;

  document.querySelectorAll("[data-github-repo]").forEach((el) => {
    el.setAttribute("href", repoUrl);
  });
  document.querySelectorAll("[data-github-issues]").forEach((el) => {
    el.setAttribute("href", issuesUrl);
  });
  document.querySelectorAll("[data-github-new-issue]").forEach((el) => {
    el.setAttribute("href", newIssueUrl);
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

function initIssuesPage() {
  const list = document.querySelector("[data-issue-list]");
  if (!list) return;

  const items = Array.from(list.querySelectorAll("[data-issue-item]"));
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const searchInput = document.querySelector("[data-issue-search]");
  const emptyState = document.querySelector("[data-issues-empty]");

  let activeFilter = "all";
  let query = "";

  function applyFilters() {
    let visibleCount = 0;
    items.forEach((item) => {
      const category = (item.getAttribute("data-category") || "").toLowerCase();
      const text = item.textContent.toLowerCase();
      const matchesCategory = activeFilter === "all" || category === activeFilter;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCategory && matchesQuery;
      item.classList.toggle("hidden", !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("hidden", visibleCount > 0);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim().toLowerCase();
      applyFilters();
    });
  }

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
