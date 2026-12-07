/* ============ AI 应用学习笔记 · 交互脚本 ============ */
(function () {
  "use strict";

  // 仓库地址：部署后改成你的真实仓库地址
  var REPO_URL = "https://github.com/ymh-youcai/ai-study-notes";
  var AUTHOR = "ymh-youcai";

  // ---------- 主题切换 ----------
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }
  syncThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncThemeIcon();
    });
  }
  function syncThemeIcon() {
    if (!themeToggle) return;
    themeToggle.textContent = root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
  }

  // ---------- 仓库链接 ----------
  var repoLinks = document.querySelectorAll(".repo-link");
  repoLinks.forEach(function (a) { a.href = REPO_URL; });
  var editLinks = document.querySelectorAll('a[title="编辑此页"]');
  editLinks.forEach(function (a) { a.href = REPO_URL + "/edit/main/index.html"; });

  // ---------- 页脚年份 ----------
  var yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = "© " + new Date().getFullYear();
  var authorEl = document.getElementById("footerAuthor");
  if (authorEl) authorEl.textContent = AUTHOR;

  // ---------- 移动端目录 ----------
  var menuToggle = document.getElementById("menuToggle");
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.getElementById("backdrop");
  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("show");
  }
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      if (backdrop) backdrop.classList.toggle("show");
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeSidebar);

  // ---------- 复制按钮 ----------
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.closest(".codeblock");
      var code = block ? block.querySelector("pre code") : null;
      if (!code) return;
      var text = code.innerText;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "已复制 ✓";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = old;
          btn.classList.remove("copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }

  // ---------- 阅读进度 & 回到顶部 ----------
  var progressBar = document.getElementById("progressBar");
  var backToTop = document.getElementById("backToTop");
  function onScroll() {
    var doc = document.documentElement;
    var total = doc.scrollHeight - doc.clientHeight;
    var scrolled = total > 0 ? (doc.scrollTop / total) * 100 : 0;
    if (progressBar) progressBar.style.width = scrolled + "%";
    if (backToTop) backToTop.classList.toggle("show", doc.scrollTop > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- 目录滚动高亮（scroll-spy） ----------
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc-link"));
  var sections = tocLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible.has(sections[i].id)) { current = sections[i].id; break; }
      }
      if (!current && sections.length) {
        // 向上滚动超出视口时，取最靠近顶部的章节
        for (var j = sections.length - 1; j >= 0; j--) {
          if (sections[j].getBoundingClientRect().top <= 120) { current = sections[j].id; break; }
        }
      }
      tocLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
      });
    }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // ---------- 目录点击后（移动端）自动收起 ----------
  tocLinks.forEach(function (link) {
    link.addEventListener("click", closeSidebar);
  });
})();

/* ============ 滚动淡入动画 ============ */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var targets = document.querySelectorAll(".hero, .section");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.04, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(function (el) {
    el.classList.add("reveal");
    io.observe(el);
  });
})();
