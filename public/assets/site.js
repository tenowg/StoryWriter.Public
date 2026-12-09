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

function initDocsPage() {
  const root = document.querySelector("[data-docs-root]");
  if (!root) return;

  const docsData = Array.isArray(window.STORYWRITER_DOCS) ? window.STORYWRITER_DOCS : [];
  const treeEl = root.querySelector("[data-docs-tree]");
  const articleEl = root.querySelector("[data-docs-article]");
  const pagerEl = root.querySelector("[data-docs-pager]");
  const searchInput = root.querySelector("[data-docs-search]");
  const emptyEl = root.querySelector("[data-docs-empty]");
  const expandAllBtn = root.querySelector("[data-tree-expand-all]");
  const collapseAllBtn = root.querySelector("[data-tree-collapse-all]");
  const sidebarEl = root.querySelector("[data-docs-sidebar]");
  const drawerToggleBtn = root.querySelector("[data-docs-drawer-toggle]");
  const mobileCurrentEl = root.querySelector("[data-docs-mobile-current]");

  if (!treeEl || !articleEl || docsData.length === 0) return;

  const nodeMap = new Map();
  const flatList = [];
  const expandedIds = new Set();

  function indexNodes(nodes, ancestors = []) {
    nodes.forEach((node) => {
      const entry = { node, ancestors };
      nodeMap.set(node.id, entry);
      flatList.push(entry);
      if (Array.isArray(node.children) && node.children.length > 0) {
        expandedIds.add(node.id);
        indexNodes(node.children, [...ancestors, node]);
      }
    });
  }

  indexNodes(docsData);

  let activeId = docsData[0].id;
  let searchQuery = "";

  function getSearchText(node) {
    const parts = [node.title || "", node.summary || "", node.tag || ""];
    if (Array.isArray(node.body)) {
      node.body.forEach((block) => {
        if (block.text) parts.push(block.text);
        if (block.title) parts.push(block.title);
        if (Array.isArray(block.items)) parts.push(block.items.join(" "));
      });
    }
    return parts.join(" ").toLowerCase();
  }

  function filterNodes(nodes, query) {
    if (!query) return nodes;
    const result = [];
    nodes.forEach((node) => {
      const selfMatch = getSearchText(node).includes(query);
      const filteredChildren = Array.isArray(node.children)
        ? filterNodes(node.children, query)
        : [];
      if (selfMatch || filteredChildren.length > 0) {
        result.push({
          ...node,
          children: selfMatch && filteredChildren.length === 0 ? node.children : filteredChildren,
        });
      }
    });
    return result;
  }

  function createChevronSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M6 3.5L10.5 8L6 12.5");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function buildTreeDom(nodes, forceExpand = false) {
    const fragment = document.createDocumentFragment();

    nodes.forEach((node) => {
      const hasChildren = Array.isArray(node.children) && node.children.length > 0;
      const isExpanded = forceExpand || expandedIds.has(node.id);

      const item = document.createElement("div");
      item.className = "tree-node";
      if (hasChildren && isExpanded) item.classList.add("expanded");
      item.setAttribute("role", "treeitem");
      if (hasChildren) item.setAttribute("aria-expanded", String(isExpanded));
      item.setAttribute("aria-selected", String(node.id === activeId));

      const row = document.createElement("div");
      row.className = "tree-row";
      if (node.id === activeId) row.classList.add("active");

      if (hasChildren) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "tree-toggle";
        toggleBtn.setAttribute("aria-label", `Toggle ${node.title}`);
        toggleBtn.appendChild(createChevronSvg());
        toggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (expandedIds.has(node.id)) {
            expandedIds.delete(node.id);
          } else {
            expandedIds.add(node.id);
          }
          renderTree();
        });
        row.appendChild(toggleBtn);
      } else {
        const spacer = document.createElement("span");
        spacer.className = "tree-spacer";
        spacer.setAttribute("aria-hidden", "true");
        row.appendChild(spacer);
      }

      const labelBtn = document.createElement("button");
      labelBtn.type = "button";
      labelBtn.className = "tree-label";
      labelBtn.textContent = node.title;
      labelBtn.addEventListener("click", () => {
        if (hasChildren && !expandedIds.has(node.id)) {
          expandedIds.add(node.id);
        }
        selectTopic(node.id, true);
      });
      row.appendChild(labelBtn);
      item.appendChild(row);

      if (hasChildren) {
        const childGroup = document.createElement("div");
        childGroup.className = "tree-children";
        childGroup.setAttribute("role", "group");
        childGroup.appendChild(buildTreeDom(node.children, forceExpand));
        item.appendChild(childGroup);
      }

      fragment.appendChild(item);
    });

    return fragment;
  }

  function renderTree() {
    const filtered = filterNodes(docsData, searchQuery);
    treeEl.innerHTML = "";
    treeEl.appendChild(buildTreeDom(filtered, Boolean(searchQuery)));
    if (emptyEl) {
      emptyEl.classList.toggle("hidden", filtered.length > 0);
    }
  }

  function appendFormattedListItem(li, text) {
    const colonIdx = text.indexOf(":");
    if (colonIdx > 0 && colonIdx < 42) {
      const strong = document.createElement("strong");
      strong.textContent = text.slice(0, colonIdx + 1);
      li.appendChild(strong);
      li.appendChild(document.createTextNode(text.slice(colonIdx + 1)));
    } else {
      li.textContent = text;
    }
  }

  function renderArticle(entry) {
    const { node, ancestors } = entry;
    articleEl.innerHTML = "";

    if (ancestors.length > 0) {
      const breadcrumb = document.createElement("div");
      breadcrumb.className = "docs-breadcrumb";
      ancestors.forEach((anc) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "docs-breadcrumb-btn";
        btn.textContent = anc.title;
        btn.addEventListener("click", () => selectTopic(anc.id, true));
        breadcrumb.appendChild(btn);

        const sep = document.createElement("span");
        sep.className = "docs-breadcrumb-sep";
        sep.textContent = "/";
        breadcrumb.appendChild(sep);
      });
      const currentSpan = document.createElement("span");
      currentSpan.textContent = node.title;
      breadcrumb.appendChild(currentSpan);
      articleEl.appendChild(breadcrumb);
    }

    const header = document.createElement("header");
    header.className = "docs-article-header";

    if (node.kicker || node.tag) {
      const meta = document.createElement("div");
      meta.className = "docs-article-meta";
      if (node.kicker) {
        const kicker = document.createElement("span");
        kicker.className = "section-kicker";
        kicker.style.marginBottom = "0";
        kicker.textContent = node.kicker;
        meta.appendChild(kicker);
      }
      if (node.tag) {
        const tag = document.createElement("span");
        tag.className = "badge badge-amber";
        tag.textContent = node.tag;
        meta.appendChild(tag);
      }
      header.appendChild(meta);
    }

    const title = document.createElement("h1");
    title.className = "docs-article-title";
    title.textContent = node.title;
    header.appendChild(title);

    if (node.summary) {
      const summary = document.createElement("p");
      summary.className = "docs-article-summary";
      summary.textContent = node.summary;
      header.appendChild(summary);
    }

    articleEl.appendChild(header);

    const body = document.createElement("div");
    body.className = "docs-article-body";

    (node.body || []).forEach((block) => {
      if (block.type === "p") {
        const p = document.createElement("p");
        p.textContent = block.text;
        body.appendChild(p);
      } else if (block.type === "h2") {
        const h2 = document.createElement("h2");
        h2.textContent = block.text;
        body.appendChild(h2);
      } else if (block.type === "ul" && Array.isArray(block.items)) {
        const ul = document.createElement("ul");
        block.items.forEach((itemText) => {
          const li = document.createElement("li");
          appendFormattedListItem(li, itemText);
          ul.appendChild(li);
        });
        body.appendChild(ul);
      } else if (block.type === "callout") {
        const box = document.createElement("div");
        box.className = `docs-callout${block.variant === "sky" ? " callout-sky" : ""}`;
        if (block.title) {
          const cTitle = document.createElement("div");
          cTitle.className = "docs-callout-title";
          cTitle.textContent = block.title;
          box.appendChild(cTitle);
        }
        const cBody = document.createElement("p");
        cBody.textContent = block.text;
        box.appendChild(cBody);
        body.appendChild(box);
      } else if (block.type === "code") {
        const wrap = document.createElement("div");
        wrap.className = "docs-code-block";

        const headerBar = document.createElement("div");
        headerBar.className = "docs-code-header";

        const label = document.createElement("span");
        label.className = "docs-code-label";
        label.textContent = block.label || "Snippet";
        headerBar.appendChild(label);

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "docs-code-copy";
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(block.code || "");
            copyBtn.textContent = "Copied";
            setTimeout(() => {
              copyBtn.textContent = "Copy";
            }, 1500);
          } catch {
            copyBtn.textContent = "Copy";
          }
        });
        headerBar.appendChild(copyBtn);
        wrap.appendChild(headerBar);

        const pre = document.createElement("pre");
        pre.className = "docs-code-pre";
        const code = document.createElement("code");
        code.textContent = block.code || "";
        pre.appendChild(code);
        wrap.appendChild(pre);

        body.appendChild(wrap);
      }
    });

    articleEl.appendChild(body);

    if (mobileCurrentEl) {
      mobileCurrentEl.textContent = node.title;
    }
  }

  function renderPager() {
    if (!pagerEl) return;
    pagerEl.innerHTML = "";
    const idx = flatList.findIndex((item) => item.node.id === activeId);
    const prev = idx > 0 ? flatList[idx - 1] : null;
    const next = idx >= 0 && idx < flatList.length - 1 ? flatList[idx + 1] : null;

    if (prev) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "docs-pager-btn prev";
      const dir = document.createElement("span");
      dir.className = "docs-pager-dir";
      dir.textContent = "← Previous";
      const t = document.createElement("span");
      t.className = "docs-pager-title";
      t.textContent = prev.node.title;
      btn.appendChild(dir);
      btn.appendChild(t);
      btn.addEventListener("click", () => selectTopic(prev.node.id, true));
      pagerEl.appendChild(btn);
    } else {
      const placeholder = document.createElement("div");
      pagerEl.appendChild(placeholder);
    }

    if (next) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "docs-pager-btn next";
      const dir = document.createElement("span");
      dir.className = "docs-pager-dir";
      dir.textContent = "Next →";
      const t = document.createElement("span");
      t.className = "docs-pager-title";
      t.textContent = next.node.title;
      btn.appendChild(dir);
      btn.appendChild(t);
      btn.addEventListener("click", () => selectTopic(next.node.id, true));
      pagerEl.appendChild(btn);
    }
  }

  function selectTopic(id, updateHash = false) {
    const entry = nodeMap.get(id) || flatList[0];
    if (!entry) return;

    activeId = entry.node.id;
    entry.ancestors.forEach((anc) => expandedIds.add(anc.id));

    if (updateHash && window.location.hash !== `#${activeId}`) {
      history.pushState(null, "", `#${activeId}`);
    }

    renderTree();
    renderArticle(entry);
    renderPager();

    if (sidebarEl && sidebarEl.classList.contains("open")) {
      sidebarEl.classList.remove("open");
      if (drawerToggleBtn) drawerToggleBtn.setAttribute("aria-expanded", "false");
    }
  }

  function syncFromHash() {
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (hashId && nodeMap.has(hashId)) {
      selectTopic(hashId, false);
    } else {
      selectTopic(docsData[0].id, false);
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderTree();
    });
  }

  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      flatList.forEach(({ node }) => {
        if (Array.isArray(node.children) && node.children.length > 0) {
          expandedIds.add(node.id);
        }
      });
      renderTree();
    });
  }

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", () => {
      expandedIds.clear();
      renderTree();
    });
  }

  if (drawerToggleBtn && sidebarEl) {
    drawerToggleBtn.addEventListener("click", () => {
      const isOpen = sidebarEl.classList.toggle("open");
      drawerToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
}

document.addEventListener("DOMContentLoaded", () => {
  initGitHubLinks();
  initMobileNav();
  initIssuesPage();
  initTesterForm();
  initDocsPage();
});
