/* =========================================================
   Backend Development Textbook - Shared Interactive Script
   ========================================================= */
(function () {
  const STORAGE_KEY = "backend_textbook_progress_v1";
  const THEME_KEY = "backend_textbook_theme_v1";

  const STAGE2_CHAPTERS = [
    { id: "s2-ch01", file: "ch01-rdb-basics.html", title: "第1章：RDBの基本概念・型・制約" },
    { id: "s2-ch02", file: "ch02-ddl-setup.html", title: "第2章：テーブル作成(DDL)と実習DB" },
    { id: "s2-ch03", file: "ch03-select-where-order.html", title: "第3章：SELECT・WHERE・ORDER BY" },
    { id: "s2-ch04", file: "ch04-crud-write.html", title: "第4章：INSERT・UPDATE・DELETE" },
    { id: "s2-ch05", file: "ch05-join.html", title: "第5章：テーブル結合（JOIN）" },
    { id: "s2-ch06", file: "ch06-table-design.html", title: "第6章：テーブル設計・正規化・ER図" },
    { id: "s2-ch07", file: "ch07-practice-and-cheat.html", title: "第7章：総合演習＆チートシート" }
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { chapters: {}, checks: {} };
    } catch (_) {
      return { chapters: {}, checks: {} };
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage errors (e.g., restricted browser mode)
    }
  }

  // ---------- Theme Toggle ----------
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    function updateLabel() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.textContent = isDark ? "☀ ライトモード" : "🌙 ダークモード";
    }
    updateLabel();
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      updateLabel();
    });
  }

  // ---------- Mobile Sidebar ----------
  function initSidebarToggle() {
    const menuBtn = document.getElementById("menu-btn");
    const sidebar = document.getElementById("sidebar");
    if (!menuBtn || !sidebar) return;
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (window.innerWidth > 920) return;
      if (!sidebar.classList.contains("open")) return;
      if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
        sidebar.classList.remove("open");
      }
    });
  }

  // ---------- Build Chapter Sidebar ----------
  function initChapterSidebar() {
    const navContainer = document.getElementById("stage2-nav");
    const currentId = document.body.dataset.chapterId;
    if (!navContainer) return;

    const progress = loadProgress();
    const isPortal = document.body.dataset.page === "portal";
    const prefix = isPortal ? "./stage2/" : "./";

    navContainer.innerHTML = "";
    STAGE2_CHAPTERS.forEach((ch) => {
      const li = document.createElement("li");
      li.className = "nav-item";
      const a = document.createElement("a");
      a.className = "nav-link";
      a.href = prefix + ch.file;
      if (ch.id === currentId) a.classList.add("active");
      if (progress.chapters[ch.id]) a.classList.add("completed");
      a.innerHTML = `<span class="nav-check">✓</span><span>${ch.title}</span>`;
      li.appendChild(a);
      navContainer.appendChild(li);
    });
  }

  // ---------- Auto TOC from h2 ----------
  function initToc() {
    const tocList = document.getElementById("page-toc");
    if (!tocList) return;
    const headings = document.querySelectorAll("main h2[id]");
    if (headings.length === 0) return;
    tocList.innerHTML = "";
    headings.forEach((h) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }

  // ---------- Copy Buttons on Code Blocks ----------
  function initCodeCopy() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const btn = block.querySelector(".copy-btn");
      const code = block.querySelector("pre code");
      if (!btn || !code) return;
      btn.addEventListener("click", async () => {
        const text = code.innerText;
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = "コピーしました";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "コピー";
            btn.classList.remove("copied");
          }, 1600);
        } catch (_) {
          // Fallback selection
          const range = document.createRange();
          range.selectNodeContents(code);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          document.execCommand("copy");
          sel.removeAllRanges();
          btn.textContent = "コピーしました";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "コピー";
            btn.classList.remove("copied");
          }, 1600);
        }
      });
    });
  }

  // ---------- Lightweight SQL Syntax Highlight ----------
  function initSqlHighlight() {
    const keywords = new Set([
      "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "BETWEEN", "LIKE", "IS", "NULL",
      "ORDER", "BY", "ASC", "DESC", "LIMIT", "OFFSET", "AS", "DISTINCT",
      "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
      "CREATE", "DATABASE", "TABLE", "ALTER", "ADD", "DROP", "USE", "SHOW", "DATABASES", "TABLES", "DESCRIBE",
      "PRIMARY", "KEY", "FOREIGN", "REFERENCES", "UNIQUE", "DEFAULT", "CHECK", "AUTO_INCREMENT",
      "ON", "CASCADE", "RESTRICT", "JOIN", "INNER", "LEFT", "RIGHT", "OUTER",
      "GROUP", "HAVING", "IF", "EXISTS", "GENERATED", "ALWAYS", "IDENTITY",
      "INT", "INTEGER", "BIGINT", "VARCHAR", "TEXT", "DATE", "DATETIME", "TIMESTAMP", "BOOLEAN", "TINYINT", "SERIAL",
      "CURRENT_TIMESTAMP", "TRUE", "FALSE", "ENGINE", "CHARSET", "CHARACTER", "COLLATE", "BEGIN", "COMMIT", "ROLLBACK"
    ]);
    const funcs = new Set(["COUNT", "SUM", "AVG", "MAX", "MIN", "NOW", "CURDATE", "CURRENT_DATE", "COALESCE", "CONCAT"]);

    function escapeHtml(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    document.querySelectorAll('pre code.lang-sql').forEach((el) => {
      const src = el.textContent;
      const lines = src.split("\n");
      const rendered = lines.map((line) => {
        const comIdx = line.indexOf("--");
        let codePart = line;
        let comPart = "";
        if (comIdx !== -1) {
          // Make sure -- is not inside single quotes
          const before = line.slice(0, comIdx);
          const quoteCount = (before.match(/'/g) || []).length;
          if (quoteCount % 2 === 0) {
            codePart = before;
            comPart = line.slice(comIdx);
          }
        }
        // Tokenize strings, words, numbers
        const escaped = codePart.replace(/'[^']*'|`[^`]*`|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b|[&<>]/g, (m) => {
          if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
          if (m.startsWith("'") || m.startsWith("`")) {
            return `<span class="tok-str">${escapeHtml(m)}</span>`;
          }
          if (/^\d+$/.test(m)) {
            return `<span class="tok-num">${m}</span>`;
          }
          const upper = m.toUpperCase();
          if (keywords.has(upper)) {
            return `<span class="tok-kw">${m}</span>`;
          }
          if (funcs.has(upper)) {
            return `<span class="tok-fn">${m}</span>`;
          }
          return m;
        });
        const commentHtml = comPart ? `<span class="tok-com">${escapeHtml(comPart)}</span>` : "";
        return escaped + commentHtml;
      });
      el.innerHTML = rendered.join("\n");
    });
  }

  // ---------- Interactive Quizzes ----------
  function initQuizzes() {
    document.querySelectorAll(".quiz-box").forEach((box) => {
      const options = box.querySelectorAll(".quiz-opt");
      const feedback = box.querySelector(".quiz-feedback");
      options.forEach((opt) => {
        opt.addEventListener("click", () => {
          const isCorrect = opt.dataset.correct === "true";
          options.forEach((o) => {
            o.classList.remove("is-correct", "is-wrong");
            if (o.dataset.correct === "true") {
              o.classList.add("is-correct");
            }
          });
          if (!isCorrect) {
            opt.classList.add("is-wrong");
          }
          if (feedback) {
            const explain = box.dataset.explain || "";
            feedback.classList.remove("correct", "wrong");
            feedback.classList.add("show", isCorrect ? "correct" : "wrong");
            feedback.innerHTML = `<strong>${isCorrect ? "正解！" : "惜しい！"}</strong> ${explain}`;
          }
        });
      });
    });
  }

  // ---------- Progressive Reveal (Hints / Answers) ----------
  function initReveals() {
    document.querySelectorAll("[data-reveal-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.revealTarget;
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const showing = panel.classList.toggle("show");
        const labelShow = btn.dataset.labelShow || btn.textContent;
        const labelHide = btn.dataset.labelHide || "閉じる";
        if (!btn.dataset.labelShow) btn.dataset.labelShow = labelShow;
        btn.textContent = showing ? labelHide : labelShow;
      });
    });
  }

  // ---------- Chapter Complete Button ----------
  function initCompleteButton() {
    const btn = document.getElementById("mark-complete-btn");
    const statusText = document.getElementById("complete-status-text");
    const chapterId = document.body.dataset.chapterId;
    if (!btn || !chapterId) return;

    function render() {
      const progress = loadProgress();
      const done = Boolean(progress.chapters[chapterId]);
      if (done) {
        btn.textContent = "✓ 学習完了（取り消す）";
        btn.className = "btn btn-accent";
        if (statusText) statusText.textContent = "この章は学習完了として記録されています。";
      } else {
        btn.textContent = "この章を完了にする";
        btn.className = "btn btn-primary";
        if (statusText) statusText.textContent = "読み終えて演習を試したら、完了ボタンを押して進捗を記録しましょう。";
      }
      initChapterSidebar();
    }

    btn.addEventListener("click", () => {
      const progress = loadProgress();
      progress.chapters[chapterId] = !progress.chapters[chapterId];
      saveProgress(progress);
      render();
    });

    render();
  }

  // ---------- Persistent Checklists ----------
  function initChecklists() {
    const progress = loadProgress();
    document.querySelectorAll('input[type="checkbox"][data-check-id]').forEach((cb) => {
      const id = cb.dataset.checkId;
      cb.checked = Boolean(progress.checks[id]);
      cb.addEventListener("change", () => {
        const latest = loadProgress();
        latest.checks[id] = cb.checked;
        saveProgress(latest);
        updatePortalProgress();
      });
    });
  }

  // ---------- Portal Progress Dashboard ----------
  function updatePortalProgress() {
    const fill = document.getElementById("stage2-progress-fill");
    const label = document.getElementById("stage2-progress-label");
    if (!fill || !label) return;

    const progress = loadProgress();
    const total = STAGE2_CHAPTERS.length;
    const done = STAGE2_CHAPTERS.filter((ch) => progress.chapters[ch.id]).length;
    const pct = Math.round((done / total) * 100);
    fill.style.width = pct + "%";
    label.textContent = `第2段階 進捗：${done} / ${total} 章完了（${pct}%）`;

    // Update chapter cards on portal
    STAGE2_CHAPTERS.forEach((ch) => {
      const badge = document.querySelector(`[data-portal-badge="${ch.id}"]`);
      if (!badge) return;
      if (progress.chapters[ch.id]) {
        badge.textContent = "✓ 完了";
        badge.className = "pill pill-accent";
      } else {
        badge.textContent = "未完了";
        badge.className = "pill";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebarToggle();
    initChapterSidebar();
    initToc();
    initSqlHighlight();
    initCodeCopy();
    initQuizzes();
    initReveals();
    initCompleteButton();
    initChecklists();
    updatePortalProgress();
  });
})();
