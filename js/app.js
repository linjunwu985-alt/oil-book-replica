/*
 * Oil Book 首页复刻 · 交互
 * 主题切换、顶部通知条、时间线渲染、来源调研卡片、全站搜索、轻提示
 * 页面数据见 js/data.js
 */
(function () {
  "use strict";

  const siteUrl = (path) => SITE + path;

  /* ---------- 小工具 ---------- */

  const $ = (selector, root = document) => root.querySelector(selector);

  const SVG_NS = "http://www.w3.org/2000/svg";
  const SVG_TAGS = new Set(["svg", "path", "circle", "rect", "line", "polyline", "polygon", "g", "defs"]);

  /** 创建元素：el("a", { class: "x", href: "/y", text: "内容" }, [子节点…])；svg 及其子元素走 SVG 命名空间 */
  function el(tag, attrs, children) {
    const node = SVG_TAGS.has(tag) ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (value == null || value === false) return;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else node.setAttribute(key, value === true ? "" : value);
    });
    (Array.isArray(children) ? children : [children])
      .filter((child) => child != null && child !== false)
      .forEach((child) => node.append(child));
    return node;
  }

  const store = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        /* 隐私模式下不可用时静默跳过 */
      }
    },
  };

  /* ---------- 轻提示 ---------- */

  const toast = $("#toast");
  let toastTimer = 0;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2200);
  }

  // 带 data-toast 的控件（登录、开通 Pro、了解详情…）在复刻版里只弹提示
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-toast]");
    if (trigger) showToast(trigger.dataset.toast);
  });

  /* ---------- 主题切换 ---------- */

  const PREFS_KEY = "oil-book:reader-prefs";
  const themeToggle = $("#theme-toggle");
  const root = document.documentElement;

  function readPrefs() {
    try {
      return JSON.parse(store.get(PREFS_KEY) || "{}") || {};
    } catch (error) {
      return {};
    }
  }

  function syncThemeToggle() {
    const label = root.dataset.theme === "dark" ? "切换为浅色模式" : "切换为深色模式";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    store.set(PREFS_KEY, JSON.stringify({ ...readPrefs(), theme: next }));
    syncThemeToggle();
  });

  syncThemeToggle();

  /* ---------- 顶部通知条 ---------- */

  const NOTICE_KEY = "oil-book:notice-dismissed";
  const notice = $("#notice");
  const noticeText = $(".notice__text", notice).textContent.trim();

  // 关闭状态按通知文案记忆：文案变了就重新显示
  if (store.get(NOTICE_KEY) !== noticeText) root.classList.remove("notice-dismissed");

  $("#notice-close").addEventListener("click", () => {
    root.classList.add("notice-dismissed");
    store.set(NOTICE_KEY, noticeText);
  });

  /* ---------- 时间线 ---------- */

  const KIND_LABEL = { guide: "实战指南", blog: "博客", curated: "精选收录" };

  function renderEntry(entry, index) {
    const isBook = entry.kind !== "blog";
    return el("a", { class: "entry" + (entry.fresh ? " entry--fresh" : ""), href: siteUrl(entry.href) }, [
      el("time", { class: "entry__date", datetime: entry.date, title: entry.date, text: entry.date.slice(5) }),
      el("span", { class: "entry__dot-col", "aria-hidden": "true" }, el("span", { class: "entry__dot" })),
      el("div", { class: "entry__body" }, [
        el("div", { class: "entry__cover", "aria-hidden": "true" }, [
          el("div", { class: "cover " + (isBook ? "cover--book" : "cover--blog") }, [
            el("img", {
              src: siteUrl(entry.cover),
              alt: "",
              width: isBook ? 114 : 158,
              height: isBook ? 152 : 104,
              loading: index < 4 ? "eager" : "lazy",
              decoding: "async",
            }),
          ]),
        ]),
        el("div", { class: "entry__text" }, [
          el("div", { class: "entry__meta" }, [
            el("span", { class: `entry__tag entry__tag--${entry.kind}`, text: KIND_LABEL[entry.kind] }),
            entry.pro ? el("span", { class: "entry__pro", text: "✦ Pro" }) : null,
            entry.fresh ? el("span", { class: "entry__fresh", text: "新上线" }) : null,
          ]),
          el("h3", { class: "entry__title", text: entry.title }),
          el("p", { class: "entry__excerpt", text: entry.excerpt }),
        ]),
      ]),
    ]);
  }

  function renderTimeline() {
    // 按月份归组，保持 ENTRIES 原有顺序
    const groups = new Map();
    ENTRIES.forEach((entry, index) => {
      const key = entry.date.slice(0, 7);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push([entry, index]);
    });

    const fragment = document.createDocumentFragment();
    groups.forEach((items, key) => {
      fragment.append(
        el("section", { class: "timeline__group" }, [
          el("h2", { class: "timeline__month", text: `${key.slice(0, 4)} · ${Number(key.slice(5))} 月` }),
          el("div", { class: "timeline__list" }, items.map(([entry, index]) => renderEntry(entry, index))),
        ]),
      );
    });
    $("#timeline-groups").append(fragment);
  }

  function renderTimelineMore() {
    if (!OLDER_COUNT) return;
    const wrap = el("div", { class: "timeline__more" });
    const button = el("button", {
      class: "timeline__more-btn",
      type: "button",
      "aria-expanded": "false",
      text: `展开更早内容（还有 ${OLDER_COUNT} 条） ▾`,
    });
    button.addEventListener("click", () => {
      button.hidden = true;
      wrap.append(
        el("p", { class: "timeline__older-note" }, [
          `复刻版只内置了首屏条目，更早的 ${OLDER_COUNT} 条内容请到`,
          el("a", { href: SITE, target: "_blank", rel: "noopener", text: "原站" }),
          "查看。",
        ]),
      );
    });
    wrap.append(button);
    $("#timeline-groups").after(wrap);
  }

  /* ---------- 来源调研卡片 ---------- */

  const SURVEY_KEY = "oil-book:source-survey";
  const SURVEY_DELAY = 900;
  const survey = $("#survey");
  const surveyOther = $("#survey-other");
  const surveyInput = $("#survey-input");
  const surveySubmit = $(".survey__submit");
  const otherPill = $('.pill[data-value="other"]');

  function openSurvey() {
    if (!survey.hidden) return;
    survey.hidden = false;
    survey.dataset.state = "closed";
    void survey.offsetWidth; // 先应用隐藏态，再切换到 open 才会播放进入动画
    survey.dataset.state = "open";
  }

  function closeSurvey() {
    if (survey.hidden) return;
    survey.dataset.state = "closing";
    setTimeout(() => {
      survey.hidden = true;
    }, 330);
  }

  function toggleSurveyOther() {
    const open = otherPill.getAttribute("aria-pressed") !== "true";
    otherPill.setAttribute("aria-pressed", String(open));
    surveyOther.classList.toggle("is-open", open);
    surveyOther.setAttribute("aria-hidden", String(!open));
    [surveyInput, surveySubmit].forEach((control) => {
      control.disabled = !open;
      control.tabIndex = open ? 0 : -1;
    });
    if (open) surveyInput.focus();
  }

  // 提交后整张卡片换成一行感谢，稍后自动收起
  function finishSurvey() {
    $(".survey__header", survey).remove();
    $(".survey__pills", survey).remove();
    surveyOther.remove();
    survey.append(
      el("div", { class: "survey__thanks", role: "status", "aria-live": "polite" }, [
        el("span", { class: "survey__thanks-icon", "aria-hidden": "true" }, [
          el("svg", { width: "12", height: "12", viewBox: "0 0 12 12", fill: "none" }, [
            el("path", { d: "m2.5 6.2 2.4 2.4 4.6-5", stroke: "currentColor", "stroke-width": "1.7", "stroke-linecap": "round", "stroke-linejoin": "round" }),
          ]),
        ]),
        el("span", { text: "感谢反馈" }),
      ]),
    );
    setTimeout(closeSurvey, 3200);
  }

  $("#survey-pills").addEventListener("click", (event) => {
    const pill = event.target.closest(".pill");
    if (!pill) return;
    if (pill.dataset.value === "other") {
      toggleSurveyOther();
      return;
    }
    store.set(SURVEY_KEY, pill.dataset.value);
    finishSurvey();
  });

  $("#survey-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = surveyInput.value.trim();
    store.set(SURVEY_KEY, text ? `other: ${text}` : "other");
    finishSurvey();
  });

  $("#survey-close").addEventListener("click", () => {
    store.set(SURVEY_KEY, "dismissed");
    closeSurvey();
  });

  if (!store.get(SURVEY_KEY)) setTimeout(openSurvey, SURVEY_DELAY);

  /* ---------- 全站搜索 ---------- */

  const SEARCH_KIND_LABEL = { course: "课程", blog: "博客", curated: "精选" };
  const SEARCH_INDEX = [
    ...RECOMMENDED,
    // 时间线条目也能被搜到；搜索里「实战指南」的徽标显示为「课程」
    ...ENTRIES.map((entry) => ({
      kind: entry.kind === "blog" ? "blog" : "course",
      href: entry.href,
      cover: entry.cover,
      title: entry.title,
      snippet: entry.excerpt,
      pro: entry.pro,
    })),
  ];

  const searchDialog = $("#search-dialog");
  const searchInput = $("#search-input");
  const searchClear = $("#search-clear");
  const searchHeading = $("#search-heading");
  const searchStatus = $("#search-status");
  const searchMessage = $("#search-message");
  const searchList = $("#search-results");
  let searchResults = [];
  let activeIndex = 0;

  /** 把 text 里命中的关键词包成 <mark> */
  function appendHighlighted(node, text, word) {
    if (!word) {
      node.append(text);
      return;
    }
    const haystack = text.toLowerCase();
    let cursor = 0;
    let hit = haystack.indexOf(word, cursor);
    while (hit !== -1) {
      node.append(text.slice(cursor, hit), el("mark", { text: text.slice(hit, hit + word.length) }));
      cursor = hit + word.length;
      hit = haystack.indexOf(word, cursor);
    }
    node.append(text.slice(cursor));
  }

  /** 命中位置靠后时，截取命中处附近的一段作为摘要 */
  function snippetAround(text, word) {
    const hit = text.toLowerCase().indexOf(word);
    const start = Math.max(0, hit - 40);
    return (start > 0 ? "…" : "") + text.slice(start, start + 120);
  }

  function renderSearchItem(item, index, word, singleLine) {
    const isPortrait = item.kind === "course";
    const link = el("a", { class: "search-result__link", href: siteUrl(item.href), tabindex: "-1" }, [
      el("span", { class: "search-result__thumb", "aria-hidden": "true" }, [
        el("span", { class: "thumb " + (isPortrait ? "thumb--portrait" : "thumb--landscape") }, [
          el("img", { src: siteUrl(item.cover), alt: "", decoding: "async" }),
        ]),
      ]),
      el("span", { class: "search-result__body" }, [
        el("span", { class: "search-result__meta" }, [
          el("span", { class: `kind kind--${item.kind}`, text: SEARCH_KIND_LABEL[item.kind] }),
          item.pro ? el("span", { class: "pro-badge", text: "✦ Pro" }) : null,
        ]),
        el("span", { class: "search-result__title" }),
        el("span", { class: "search-result__snippet" + (singleLine ? " search-result__snippet--single" : "") }),
      ]),
    ]);
    appendHighlighted($(".search-result__title", link), item.title, word);
    appendHighlighted(
      $(".search-result__snippet", link),
      singleLine ? item.snippet : snippetAround(item.snippet, word),
      word,
    );
    link.addEventListener("mouseenter", () => setActiveResult(index));

    return el("li", { class: "search-result", role: "option", id: `search-option-${index}`, "aria-selected": "false" }, link);
  }

  function setActiveResult(index) {
    if (!searchResults.length) {
      searchInput.removeAttribute("aria-activedescendant");
      return;
    }
    activeIndex = (index + searchResults.length) % searchResults.length;
    [...searchList.children].forEach((item, i) => item.setAttribute("aria-selected", String(i === activeIndex)));
    searchInput.setAttribute("aria-activedescendant", `search-option-${activeIndex}`);
  }

  // 空查询显示「推荐阅读」，有关键词则在本地索引里筛选
  function renderSearch() {
    const query = searchInput.value.trim();
    const word = query.toLowerCase().split(/\s+/)[0] || "";
    const searching = Boolean(query);

    searchClear.hidden = !searching;
    searchHeading.hidden = searching;
    searchStatus.hidden = !searching;
    searchMessage.hidden = true;
    searchList.replaceChildren();
    searchList.setAttribute("aria-label", searching ? "搜索结果" : "推荐阅读");

    if (!searching) {
      searchResults = RECOMMENDED;
    } else {
      searchResults = SEARCH_INDEX.filter((item) =>
        `${item.title} ${item.snippet}`.toLowerCase().includes(word),
      );
      searchStatus.textContent = `共 ${searchResults.length} 条结果`;
    }

    if (!searchResults.length) {
      searchMessage.hidden = false;
      setActiveResult(0);
      return;
    }

    searchList.append(...searchResults.map((item, index) => renderSearchItem(item, index, word, !searching)));
    setActiveResult(0);
  }

  function openSearch() {
    if (searchDialog.open) return;
    searchInput.value = "";
    searchDialog.showModal();
    renderSearch();
    $("#search-body").scrollTop = 0;
    searchInput.focus();
  }

  function closeSearch() {
    if (searchDialog.open) searchDialog.close();
  }

  $("#search-trigger").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    renderSearch();
    searchInput.focus();
  });
  searchInput.addEventListener("input", renderSearch);
  // 浏览器原生行为：在搜索框里按 Esc 会先清空内容，此时同步刷新结果
  searchInput.addEventListener("search", renderSearch);

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchDialog.open) closeSearch();
      else openSearch();
    }
  });

  searchDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveResult(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveResult(activeIndex - 1);
    } else if (event.key === "Enter" && searchResults.length) {
      event.preventDefault();
      window.location.href = siteUrl(searchResults[activeIndex].href);
    } else if (event.key === "Escape" && searchInput.value) {
      // 原生清空发生在按键处理之后，下一帧再重绘
      requestAnimationFrame(renderSearch);
    }
  });

  /* ---------- 封面加载失败时只留底色块 ---------- */

  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (img instanceof HTMLImageElement && img.closest(".cover, .thumb")) img.classList.add("is-broken");
    },
    true,
  );

  /* ---------- 启动 ---------- */

  renderTimeline();
  renderTimelineMore();
})();
