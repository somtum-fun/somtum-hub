/* Somtum.fun Hub — links to somtum.fun sites, tools and repos */
"use strict";

(function () {
  var isDev = (location.hostname || "").indexOf("blueskychan.dev") !== -1;
  var DOMAIN = isDev ? "blueskychan.dev" : "somtum.fun";

  function site(sub) {
    return "https://" + sub + "." + DOMAIN;
  }

  var SECTIONS = [
    {
      id: "core",
      title: "Websites",
      icon: "public",
      sub: "Main sites, downloads and docs",
      items: [
        {
          name: "Somtum.fun",
          host: "osu." + DOMAIN,
          url: site("osu"),
          badge: "Main",
          icon: "sports_esports",
          tone: "pink",
          desc: "Main website — leaderboards, profiles, beatmaps, wiki, news and teams.",
          tags: "osu main web leaderboards profiles wiki",
        },
        {
          name: "Classic Site",
          host: "old." + DOMAIN,
          url: site("old"),
          badge: "Classic",
          icon: "history",
          tone: "amber",
          desc: "Old-style osu! web frontend for fast, lightweight browsing.",
          tags: "old classic legacy web",
        },
        {
          name: "Downloads",
          host: "dl." + DOMAIN,
          url: site("dl"),
          badge: "Clients",
          icon: "download",
          tone: "sky",
          desc: "Builds for TumThai, TumThai!Next, Somtum Client (Stable), Legacy and Patcher.",
          tags: "download tumthai stable legacy client installer",
        },
        {
          name: "Documentation",
          host: "docs.somtum.fun",
          url: "https://docs.somtum.fun",
          badge: "Docs",
          icon: "menu_book",
          tone: "violet",
          desc: "Guides for playing, custom rulesets, APIs and running TomYum.",
          tags: "docs wiki api guide documentation",
        },
      ],
    },
    {
      id: "analytics",
      title: "Analytics, PP & Status",
      icon: "monitoring",
      sub: "Stats, PP reworks and uptime",
      items: [
        {
          name: "PP Reworks",
          host: "rework." + DOMAIN,
          url: site("rework"),
          badge: "PP",
          icon: "science",
          tone: "pink",
          desc: "Compare live PP, upcoming confirmed reworks and community PRs with a score calculator.",
          tags: "pp rework plara calculator leaderboard preview pr",
        },
        {
          name: "Stats",
          host: "stats." + DOMAIN,
          url: site("stats"),
          badge: "Stats",
          icon: "bar_chart",
          tone: "lime",
          desc: "Online players and countries, monthly archives since 2024, top plays and mapper stats.",
          tags: "stats analytics online history monthly charts",
        },
        {
          name: "Server Status",
          host: "status.somtum.fun",
          url: "https://status.somtum.fun",
          badge: "Uptime",
          icon: "verified",
          tone: "teal",
          desc: "Live service checks, latency graphs, server metrics and incident history.",
          tags: "status uptime monitoring incidents health",
        },
      ],
    },
    {
      id: "community",
      title: "Beatmaps & Community",
      icon: "library_music",
      sub: "Nomination, Loved voting, beatmap mirror and Discord",
      items: [
        {
          name: "Beatmap Nominators",
          host: "bn." + DOMAIN,
          url: site("bn"),
          badge: "QAT",
          icon: "fact_check",
          tone: "violet",
          desc: "Nomination and quality-assurance site for ranking beatmaps on Somtum.",
          tags: "bn qat nominators ranking beatmaps",
        },
        {
          name: "Project Loved",
          host: "loved.somtum.fun",
          url: "https://loved.somtum.fun",
          badge: "Loved",
          icon: "favorite",
          tone: "pink",
          desc: "Community voting for Somtum Project Loved beatmapsets.",
          tags: "loved project vote beatmaps",
        },
        {
          name: "Beatmap Cache",
          host: "beatmaps.somtum.fun",
          url: "https://beatmaps.somtum.fun",
          badge: "Mirror",
          icon: "cloud_download",
          tone: "sky",
          desc: "Beatmap mirror (.osz) used by Somtum clients and osu!direct.",
          tags: "beatmaps mirror osz direct cache",
        },
        {
          name: "Discord Server",
          host: "discord.gg/U6Ztb3mRyz",
          url: "https://discord.gg/U6Ztb3mRyz",
          badge: "Community",
          icon: "forum",
          tone: "teal",
          desc: "Announcements, score feed, support, mapping and community chat.",
          tags: "discord chat community support",
        },
        {
          name: "Supporter",
          host: "payment.somtum.fun",
          url: "https://payment.somtum.fun",
          badge: "Support",
          icon: "volunteer_activism",
          tone: "amber",
          desc: "Support server hosting and unlock supporter features.",
          tags: "supporter donate payment store",
        },
      ],
    },
    {
      id: "oss",
      title: "Clients & Source Code",
      icon: "code",
      sub: "Public repositories on github.com/somtum-fun",
      items: [
        {
          name: "TumThai & TumThai!Next",
          host: "github.com/somtum-fun/TumThai",
          url: "https://github.com/somtum-fun/TumThai",
          badge: "Client",
          icon: "bolt",
          tone: "pink",
          desc: "Custom osu!lazer clients (.NET 10 and .NET 11) with Pla-ra stars/PP and custom rulesets.",
          tags: "tumthai lazer client github dotnet",
        },
        {
          name: "Pla-ra",
          host: "github.com/somtum-fun/plara",
          url: "https://github.com/somtum-fun/plara",
          badge: "PP",
          icon: "calculate",
          tone: "lime",
          desc: "Star rating and PP library + sidecar for custom osu!lazer rulesets.",
          tags: "plara pp custom rulesets library csharp",
        },
        {
          name: "somtum-pp",
          host: "github.com/somtum-fun/somtum-pp",
          url: "https://github.com/somtum-fun/somtum-pp",
          badge: "Rust / JS",
          icon: "memory",
          tone: "amber",
          desc: "Rust, C and WebAssembly PP library matching Somtum's Vanilla, Relax and Autopilot PP.",
          tags: "somtum-pp rust wasm relax autopilot rosu akatsuki",
        },
        {
          name: "TomYum-OSS",
          host: "github.com/somtum-fun/TomYum-OSS",
          url: "https://github.com/somtum-fun/TomYum-OSS",
          badge: "Server",
          icon: "dns",
          tone: "sky",
          desc: "Open-source TomYum server, gateway, score processor and Docker compose stack.",
          tags: "tomyum server oss docker bancho",
        },
        {
          name: "somtum-rework",
          host: "github.com/somtum-fun/somtum-rework",
          url: "https://github.com/somtum-fun/somtum-rework",
          badge: "Web",
          icon: "fork_right",
          tone: "violet",
          desc: "Source code for rework.somtum.fun. Open a PR to test a new PP formula.",
          tags: "rework github open source mit",
        },
        {
          name: "Overlays & Companion Tools",
          host: "github.com/somtum-fun",
          url: "https://github.com/somtum-fun",
          badge: "Tools",
          icon: "movie_filter",
          tone: "teal",
          desc: "Somtum forks of tosu, gosumemory, danser-go, Somtum Launcher and osu-web.",
          tags: "tosu gosumemory danser launcher overlay replay",
        },
      ],
    },
  ];

  var state = { cat: "all", q: "" };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function wireCrossLinks() {
    var osuUrl = site("osu");
    var statsUrl = site("stats");
    var reworkUrl = site("rework");
    var statusUrl = "https://status.somtum.fun";
    ["nav-home", "pill-osu", "foot-osu"].forEach(function (id) {
      var a = $(id);
      if (a) a.href = osuUrl;
    });
    if ($("foot-osu")) $("foot-osu").textContent = "osu." + DOMAIN;
    ["pill-stats", "foot-stats"].forEach(function (id) {
      var a = $(id);
      if (a) a.href = statsUrl;
    });
    ["pill-status", "foot-status"].forEach(function (id) {
      var a = $(id);
      if (a) a.href = statusUrl;
    });
    ["pill-rework", "foot-rework"].forEach(function (id) {
      var a = $(id);
      if (a) a.href = reworkUrl;
    });
    $("env-sub").textContent = DOMAIN;
  }

  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem("somtum-hub-theme") || localStorage.getItem("somtum-stats-theme");
    } catch (e) { /* ignore */ }
    var theme = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    applyTheme(theme);
    $("theme-toggle").addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("somtum-hub-theme", theme); } catch (e) { /* ignore */ }
    $("theme-icon-sun").hidden = theme !== "dark";
    $("theme-icon-moon").hidden = theme === "dark";
  }

  function render() {
    var wrap = $("hub-sections");
    wrap.innerHTML = "";
    var q = state.q.trim().toLowerCase();
    var totalShown = 0;

    SECTIONS.forEach(function (sec) {
      if (state.cat !== "all" && sec.id !== state.cat) return;
      var items = sec.items.filter(function (it) {
        if (!q) return true;
        var hay = (it.name + " " + it.host + " " + it.desc + " " + it.badge + " " + it.tags).toLowerCase();
        return hay.indexOf(q) !== -1;
      });
      if (!items.length) return;
      totalShown += items.length;

      var section = el("section", "hub-section");
      var head = el("div", "sec-head");
      var h2 = el("h2", "sec-title");
      var ic = el("span", "msr", sec.icon);
      ic.setAttribute("data-fill", "1");
      ic.setAttribute("aria-hidden", "true");
      h2.appendChild(ic);
      h2.appendChild(el("span", "", sec.title));
      head.appendChild(h2);
      head.appendChild(el("span", "sec-sub", sec.sub));
      section.appendChild(head);

      var grid = el("div", "cards-grid");
      items.forEach(function (it) {
        var card = el("a", "tool-card m3-press");
        card.href = it.url;
        card.target = "_blank";
        card.rel = "noopener";

        var top = el("div", "tool-card-top");
        var iconBox = el("div", "tool-icon tone-" + it.tone);
        var icEl = el("span", "msr", it.icon);
        icEl.setAttribute("data-fill", "1");
        icEl.setAttribute("aria-hidden", "true");
        iconBox.appendChild(icEl);
        top.appendChild(iconBox);
        top.appendChild(el("span", "tool-badge", it.badge));
        card.appendChild(top);

        card.appendChild(el("h3", "tool-title", it.name));
        card.appendChild(el("p", "tool-desc", it.desc));

        var foot = el("div", "tool-foot");
        foot.appendChild(el("span", "tool-host", it.host));
        var arr = el("span", "msr tool-arrow", "arrow_outward");
        arr.setAttribute("aria-hidden", "true");
        foot.appendChild(arr);
        card.appendChild(foot);

        grid.appendChild(card);
      });

      section.appendChild(grid);
      wrap.appendChild(section);
    });

    if (!totalShown) {
      wrap.appendChild(el("div", "empty-state", "No matching items."));
    }
  }

  function boot() {
    wireCrossLinks();
    initTheme();
    var totalAll = SECTIONS.reduce(function (acc, s) { return acc + s.items.length; }, 0);
    $("total-count").textContent = totalAll + " links";

    $("cat-tabs").addEventListener("click", function (e) {
      var btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.cat = btn.getAttribute("data-cat");
      $("cat-tabs").querySelectorAll(".seg-btn").forEach(function (b) {
        var active = b.getAttribute("data-cat") === state.cat;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      render();
    });

    $("hub-search").addEventListener("input", function (e) {
      state.q = e.target.value;
      render();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
