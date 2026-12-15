/* =========================================================
   Backend Development Textbook - Shared Interactive Script
   Supports Stages 1 through 5
   ========================================================= */
(function () {
  const STORAGE_KEY = "backend_textbook_progress_v1";
  const THEME_KEY = "backend_textbook_theme_v1";

  const STAGES = {
    stage1: {
      label: "第1段階：Node.js + Express API",
      short: "第1段階",
      dir: "stage1",
      chapters: [
        { id: "s1-ch01", file: "ch01-http-rest-node.html", title: "第1章：Node.js・HTTP・REST API" },
        { id: "s1-ch02", file: "ch02-express-basics.html", title: "第2章：Express 基礎とミドルウェア" },
        { id: "s1-ch03", file: "ch03-express-crud.html", title: "第3章：REST CRUD API と JSON 保存" },
        { id: "s1-ch04", file: "ch04-async-fetch.html", title: "第4章：非同期処理（async/await）と fetch" },
        { id: "s1-ch05", file: "ch05-cors-architecture.html", title: "第5章：CORS の完全理解と連携設計" },
        { id: "s1-ch06", file: "ch06-debug-practice-cheat.html", title: "第6章：DevTools デバッグ・総合演習8問" }
      ]
    },
    stage2: {
      label: "第2段階：SQL・データベースの基礎",
      short: "第2段階",
      dir: "stage2",
      chapters: [
        { id: "s2-ch01", file: "ch01-rdb-basics.html", title: "第1章：RDBの基本概念・型・制約" },
        { id: "s2-ch02", file: "ch02-ddl-setup.html", title: "第2章：テーブル作成(DDL)と実習DB" },
        { id: "s2-ch03", file: "ch03-select-where-order.html", title: "第3章：SELECT・WHERE・ORDER BY" },
        { id: "s2-ch04", file: "ch04-crud-write.html", title: "第4章：INSERT・UPDATE・DELETE" },
        { id: "s2-ch05", file: "ch05-join.html", title: "第5章：テーブル結合（JOIN）" },
        { id: "s2-ch06", file: "ch06-table-design.html", title: "第6章：テーブル設計・正規化・ER図" },
        { id: "s2-ch07", file: "ch07-practice-and-cheat.html", title: "第7章：総合演習＆チートシート" }
      ]
    },
    stage3: {
      label: "第3段階：DB連携・認証・セキュリティ",
      short: "第3段階",
      dir: "stage3",
      chapters: [
        { id: "s3-ch01", file: "ch01-express-db.html", title: "第1章：Express × DB接続・Pool・.env" },
        { id: "s3-ch02", file: "ch02-password-hashing.html", title: "第2章：パスワードハッシュと登録・ログイン" },
        { id: "s3-ch03", file: "ch03-jwt-cookie-auth.html", title: "第3章：JWT・Cookie と認証ミドルウェア" },
        { id: "s3-ch04", file: "ch04-authorization-idor.html", title: "第4章：認可（アクセス制御）と IDOR 防御" },
        { id: "s3-ch05", file: "ch05-web-security.html", title: "第5章：Webセキュリティ（SQLi/XSS/CSRF）" },
        { id: "s3-ch06", file: "ch06-react-auth-integration.html", title: "第6章：React 認証連携と AuthContext" },
        { id: "s3-ch07", file: "ch07-security-practice-cheat.html", title: "第7章：総合演習10問＆チートシート" }
      ]
    },
    stage4: {
      label: "第4段階：デプロイして公開",
      short: "第4段階",
      dir: "stage4",
      chapters: [
        { id: "s4-ch01", file: "ch01-web-deploy-basics.html", title: "第1章：Web公開の仕組みと本番構成" },
        { id: "s4-ch02", file: "ch02-env-cors-cookie-prod.html", title: "第2章：本番対応（環境変数・CORS・Cookie）" },
        { id: "s4-ch03", file: "ch03-cloud-db-neon.html", title: "第3章：クラウド DB（Neon）構築" },
        { id: "s4-ch04", file: "ch04-backend-render.html", title: "第4章：Express バックエンド公開（Render）" },
        { id: "s4-ch05", file: "ch05-frontend-cloudflare-cicd.html", title: "第5章：Cloudflare Pages 公開＆CI/CD" },
        { id: "s4-ch06", file: "ch06-troubleshooting-practice-cheat.html", title: "第6章：障害診断演習8問＆チートシート" }
      ]
    },
    stage5: {
      label: "第5段階：TypeScript で書き直し",
      short: "第5段階",
      dir: "stage5",
      chapters: [
        { id: "s5-ch01", file: "ch01-ts-foundations.html", title: "第1章：TypeScript 基礎と静的型付け" },
        { id: "s5-ch02", file: "ch02-generics-narrowing.html", title: "第2章：ジェネリクス・型ガード・ユーティリティ型" },
        { id: "s5-ch03", file: "ch03-react-ts.html", title: "第3章：React × TypeScript 完全ガイド" },
        { id: "s5-ch04", file: "ch04-api-and-shared-types.html", title: "第4章：フロント API 層とフルスタック型設計" },
        { id: "s5-ch05", file: "ch05-express-ts.html", title: "第5章：Node.js + Express × TypeScript" },
        { id: "s5-ch06", file: "ch06-migration-practice-cheat.html", title: "第6章：段階的移行・総合演習8問＆早見表" }
      ]
    }
  };

  function detectStageKey(chapterId) {
    if (document.body.dataset.stage) return document.body.dataset.stage;
    if (!chapterId) return null;
    if (chapterId.startsWith("s1-")) return "stage1";
    if (chapterId.startsWith("s2-")) return "stage2";
    if (chapterId.startsWith("s3-")) return "stage3";
    if (chapterId.startsWith("s4-")) return "stage4";
    if (chapterId.startsWith("s5-")) return "stage5";
    return null;
  }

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
      // Ignore storage errors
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
    const currentId = document.body.dataset.chapterId;
    const stageKey = detectStageKey(currentId);
    const navContainer = document.getElementById("stage-nav") || document.getElementById("stage2-nav");
    if (!navContainer || !stageKey || !STAGES[stageKey]) return;

    const progress = loadProgress();
    const stage = STAGES[stageKey];

    navContainer.innerHTML = "";
    stage.chapters.forEach((ch) => {
      const li = document.createElement("li");
      li.className = "nav-item";
      const a = document.createElement("a");
      a.className = "nav-link";
      a.href = "./" + ch.file;
      if (ch.id === currentId) a.classList.add("active");
      if (progress.chapters[ch.id]) a.classList.add("completed");
      a.innerHTML = `<span class="nav-check">✓</span><span>${ch.title}</span>`;
      li.appendChild(a);
      navContainer.appendChild(li);
    });

    // Optional stage switcher links if container exists
    const stageSwitch = document.getElementById("stage-switch");
    if (stageSwitch) {
      stageSwitch.innerHTML = "";
      Object.keys(STAGES).forEach((key) => {
        const st = STAGES[key];
        const a = document.createElement("a");
        a.className = "stage-pill" + (key === stageKey ? " active" : "");
        a.href = `../${st.dir}/${st.chapters[0].file}`;
        a.textContent = st.short;
        stageSwitch.appendChild(a);
      });
    }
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
        } catch (_) {
          const range = document.createRange();
          range.selectNodeContents(code);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          document.execCommand("copy");
          sel.removeAllRanges();
        }
        btn.textContent = "コピーしました";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "コピー";
          btn.classList.remove("copied");
        }, 1600);
      });
    });
  }

  // ---------- Lightweight Syntax Highlight (SQL / JS / TS) ----------
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function initSqlHighlight() {
    const keywords = new Set([
      "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "BETWEEN", "LIKE", "ILIKE", "IS", "NULL",
      "ORDER", "BY", "ASC", "DESC", "LIMIT", "OFFSET", "AS", "DISTINCT", "RETURNING",
      "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE",
      "CREATE", "DATABASE", "TABLE", "ALTER", "ADD", "DROP", "USE", "SHOW", "DATABASES", "TABLES", "DESCRIBE",
      "PRIMARY", "KEY", "FOREIGN", "REFERENCES", "UNIQUE", "DEFAULT", "CHECK", "AUTO_INCREMENT",
      "ON", "CASCADE", "RESTRICT", "JOIN", "INNER", "LEFT", "RIGHT", "OUTER",
      "GROUP", "HAVING", "IF", "EXISTS", "GENERATED", "ALWAYS", "IDENTITY", "CONSTRAINT",
      "INT", "INTEGER", "BIGINT", "VARCHAR", "TEXT", "DATE", "DATETIME", "TIMESTAMP", "TIMESTAMPTZ", "BOOLEAN", "TINYINT", "SERIAL",
      "CURRENT_TIMESTAMP", "TRUE", "FALSE", "ENGINE", "CHARSET", "CHARACTER", "COLLATE", "BEGIN", "COMMIT", "ROLLBACK", "UNION", "ALL"
    ]);
    const funcs = new Set(["COUNT", "SUM", "AVG", "MAX", "MIN", "NOW", "CURDATE", "CURRENT_DATE", "COALESCE", "CONCAT"]);

    document.querySelectorAll("pre code.lang-sql").forEach((el) => {
      const lines = el.textContent.split("\n");
      el.innerHTML = lines.map((line) => {
        const comIdx = line.indexOf("--");
        let codePart = line;
        let comPart = "";
        if (comIdx !== -1 && (line.slice(0, comIdx).match(/'/g) || []).length % 2 === 0) {
          codePart = line.slice(0, comIdx);
          comPart = line.slice(comIdx);
        }
        const escaped = codePart.replace(/'[^']*'|`[^`]*`|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b|[&<>]/g, (m) => {
          if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
          if (m.startsWith("'") || m.startsWith("`")) return `<span class="tok-str">${escapeHtml(m)}</span>`;
          if (/^\d+$/.test(m)) return `<span class="tok-num">${m}</span>`;
          const upper = m.toUpperCase();
          if (keywords.has(upper)) return `<span class="tok-kw">${m}</span>`;
          if (funcs.has(upper)) return `<span class="tok-fn">${m}</span>`;
          return m;
        });
        return escaped + (comPart ? `<span class="tok-com">${escapeHtml(comPart)}</span>` : "");
      }).join("\n");
    });
  }

  function initJsTsHighlight() {
    const keywords = new Set([
      "import", "export", "default", "from", "const", "let", "var", "function", "return",
      "async", "await", "if", "else", "for", "of", "in", "while", "try", "catch", "finally",
      "throw", "new", "typeof", "instanceof", "true", "false", "null", "undefined", "void",
      "type", "interface", "extends", "implements", "declare", "namespace", "readonly", "as", "keyof",
      "string", "number", "boolean", "unknown", "never", "any", "Promise"
    ]);

    document.querySelectorAll("pre code.lang-js, pre code.lang-ts").forEach((el) => {
      const lines = el.textContent.split("\n");
      el.innerHTML = lines.map((line) => {
        // Find // comment outside quotes
        let inSingle = false, inDouble = false, inBack = false, comIdx = -1;
        for (let i = 0; i < line.length - 1; i++) {
          const ch = line[i];
          if (ch === "\\" && (inSingle || inDouble || inBack)) { i++; continue; }
          if (!inDouble && !inBack && ch === "'") inSingle = !inSingle;
          else if (!inSingle && !inBack && ch === '"') inDouble = !inDouble;
          else if (!inSingle && !inDouble && ch === "`") inBack = !inBack;
          else if (!inSingle && !inDouble && !inBack && ch === "/" && line[i + 1] === "/") {
            comIdx = i;
            break;
          }
        }
        const codePart = comIdx === -1 ? line : line.slice(0, comIdx);
        const comPart = comIdx === -1 ? "" : line.slice(comIdx);
        const escaped = codePart.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b[A-Za-z_$][A-Za-z0-9_$]*\b|\b\d+\b|[&<>]/g, (m) => {
          if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
          if (m.startsWith("'") || m.startsWith('"') || m.startsWith("`")) {
            return `<span class="tok-str">${escapeHtml(m)}</span>`;
          }
          if (/^\d+$/.test(m)) return `<span class="tok-num">${m}</span>`;
          if (keywords.has(m)) return `<span class="tok-kw">${m}</span>`;
          return m;
        });
        return escaped + (comPart ? `<span class="tok-com">${escapeHtml(comPart)}</span>` : "");
      }).join("\n");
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
            if (o.dataset.correct === "true") o.classList.add("is-correct");
          });
          if (!isCorrect) opt.classList.add("is-wrong");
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

  // ---------- Progressive Reveal ----------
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

  // ---------- Portal Stage Tabs & Progress Dashboard ----------
  function initPortalStageTabs() {
    const tabs = document.querySelectorAll("[data-portal-tab]");
    const panels = document.querySelectorAll("[data-portal-panel]");
    if (tabs.length === 0) return;

    function activate(stageKey) {
      tabs.forEach((t) => t.classList.toggle("active", t.dataset.portalTab === stageKey));
      panels.forEach((p) => {
        p.style.display = p.dataset.portalPanel === stageKey ? "block" : "none";
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => activate(tab.dataset.portalTab));
    });

    const hashStage = window.location.hash.replace("#", "");
    if (STAGES[hashStage]) {
      activate(hashStage);
    } else {
      activate("stage2");
    }
  }

  function updatePortalProgress() {
    const progress = loadProgress();
    let allTotal = 0;
    let allDone = 0;

    Object.keys(STAGES).forEach((key) => {
      const st = STAGES[key];
      const total = st.chapters.length;
      const done = st.chapters.filter((ch) => progress.chapters[ch.id]).length;
      allTotal += total;
      allDone += done;
      const pct = Math.round((done / total) * 100);

      const fill = document.getElementById(`${key}-progress-fill`);
      const label = document.getElementById(`${key}-progress-label`);
      if (fill) fill.style.width = pct + "%";
      if (label) label.textContent = `${st.short} 進捗：${done} / ${total} 章完了（${pct}%）`;

      st.chapters.forEach((ch) => {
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
    });

    const allFill = document.getElementById("overall-progress-fill");
    const allLabel = document.getElementById("overall-progress-label");
    if (allFill && allLabel && allTotal > 0) {
      const allPct = Math.round((allDone / allTotal) * 100);
      allFill.style.width = allPct + "%";
      allLabel.textContent = `全体進捗：${allDone} / ${allTotal} 章完了（${allPct}%）`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSidebarToggle();
    initChapterSidebar();
    initToc();
    initSqlHighlight();
    initJsTsHighlight();
    initCodeCopy();
    initQuizzes();
    initReveals();
    initCompleteButton();
    initChecklists();
    initPortalStageTabs();
    updatePortalProgress();
  });
})();
