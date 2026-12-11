/* =========================================================
   Frontend Development Textbook - Shared Interactive Script
   Supports Stages 1 through 3 (HTML/CSS -> JavaScript -> React)
   ========================================================= */
(function () {
  const STORAGE_KEY = "frontend_textbook_progress_v1";
  const THEME_KEY = "frontend_textbook_theme_v1";

  const STAGES = {
    stage1: {
      label: "第1段階：HTML / CSS 難所攻略",
      short: "第1段階",
      dir: "stage1",
      chapters: [
        { id: "s1-ch01", file: "ch01-boxmodel-specificity.html", title: "第1章：ボックスモデル・詳細度・カスケード" },
        { id: "s1-ch02", file: "ch02-flexbox.html", title: "第2章：Flexbox 完全攻略" },
        { id: "s1-ch03", file: "ch03-css-grid.html", title: "第3章：CSS Grid 完全攻略" },
        { id: "s1-ch04", file: "ch04-position-stacking-responsive.html", title: "第4章：Position・重ね合わせ・レスポンシブ" },
        { id: "s1-ch05", file: "ch05-practice-and-cheat.html", title: "第5章：HTML/CSS 総合演習＆チートシート" }
      ]
    },
    stage2: {
      label: "第2段階：JavaScript 基礎完全網羅",
      short: "第2段階",
      dir: "stage2",
      chapters: [
        { id: "s2-ch01", file: "ch01-values-types-references.html", title: "第1章：変数・型・参照と演算子" },
        { id: "s2-ch02", file: "ch02-functions-scope-closures.html", title: "第2章：関数・スコープ・クロージャ・this" },
        { id: "s2-ch03", file: "ch03-arrays-objects-immutability.html", title: "第3章：配列・オブジェクトとイミュータブル処理" },
        { id: "s2-ch04", file: "ch04-dom-events-storage.html", title: "第4章：DOM 操作・イベント伝播・Storage" },
        { id: "s2-ch05", file: "ch05-async-eventloop-fetch.html", title: "第5章：非同期・イベントループ・fetch" },
        { id: "s2-ch06", file: "ch06-modules-errors-classes.html", title: "第6章：ES Modules・エラー処理・クラス" },
        { id: "s2-ch07", file: "ch07-practice-and-cheat.html", title: "第7章：JavaScript 総合演習＆チートシート" }
      ]
    },
    stage3: {
      label: "第3段階：React 基礎完全網羅",
      short: "第3段階",
      dir: "stage3",
      chapters: [
        { id: "s3-ch01", file: "ch01-react-jsx-props.html", title: "第1章：React の思想・JSX・Props" },
        { id: "s3-ch02", file: "ch02-state-rendering.html", title: "第2章：State と再レンダリングの仕組み" },
        { id: "s3-ch03", file: "ch03-lists-events-forms.html", title: "第3章：条件分岐・リストと key・フォーム" },
        { id: "s3-ch04", file: "ch04-state-design-composition-ref.html", title: "第4章：状態設計・リフトアップ・useRef" },
        { id: "s3-ch05", file: "ch05-useeffect-fetching.html", title: "第5章：useEffect・データ取得・クリーンアップ" },
        { id: "s3-ch06", file: "ch06-hooks-context-perf.html", title: "第6章：カスタムフック・Reducer・Context・最適化" },
        { id: "s3-ch07", file: "ch07-practice-and-cheat.html", title: "第7章：React 総合演習＆チートシート" }
      ]
    }
  };

  function detectStageKey(chapterId) {
    if (document.body.dataset.stage) return document.body.dataset.stage;
    if (!chapterId) return null;
    if (chapterId.startsWith("s1-")) return "stage1";
    if (chapterId.startsWith("s2-")) return "stage2";
    if (chapterId.startsWith("s3-")) return "stage3";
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
    const navContainer = document.getElementById("stage-nav");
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

  // ---------- Lightweight Syntax Highlight (HTML / CSS / JS / JSX) ----------
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function initHtmlHighlight() {
    document.querySelectorAll("pre code.lang-html").forEach((el) => {
      const src = el.textContent;
      const out = src.replace(/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*)?\/?>|[&<>]/gi, (m) => {
        if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
        if (m.startsWith("<!--")) return `<span class="tok-com">${escapeHtml(m)}</span>`;
        if (/^<!DOCTYPE/i.test(m)) return `<span class="tok-kw">${escapeHtml(m)}</span>`;
        return m.replace(/^(<\/?)([A-Za-z][A-Za-z0-9-]*)([\s\S]*?)(\/?>)$/, (_, open, tag, attrs, close) => {
          const hlAttrs = attrs.replace(/([A-Za-z_:][-A-Za-z0-9_:.]*)(=)("[^"]*"|'[^']*')|([A-Za-z_:][-A-Za-z0-9_:.]*)/g, (am, name, eq, val, bare) => {
            if (name) {
              return `<span class="tok-attr">${escapeHtml(name)}</span>${eq}<span class="tok-str">${escapeHtml(val)}</span>`;
            }
            if (bare) {
              return `<span class="tok-attr">${escapeHtml(bare)}</span>`;
            }
            return escapeHtml(am);
          });
          return `${escapeHtml(open)}<span class="tok-tag">${escapeHtml(tag)}</span>${hlAttrs}${escapeHtml(close)}`;
        });
      });
      el.innerHTML = out;
    });
  }

  function initCssHighlight() {
    document.querySelectorAll("pre code.lang-css").forEach((el) => {
      const src = el.textContent;
      const out = src.replace(/\/\*[\s\S]*?\*\/|@[a-z-]+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|([ \t]+)(--[a-zA-Z0-9_-]+|[a-z-]+)(\s*:\s+)|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|dvh|svh|lvh|fr|deg|s|ms)?\b|[&<>]/g, (m, indent, prop, colon) => {
        if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
        if (m.startsWith("/*")) return `<span class="tok-com">${escapeHtml(m)}</span>`;
        if (m.startsWith("@")) return `<span class="tok-kw">${escapeHtml(m)}</span>`;
        if (m.startsWith('"') || m.startsWith("'")) return `<span class="tok-str">${escapeHtml(m)}</span>`;
        if (prop) return `${indent}<span class="tok-prop">${escapeHtml(prop)}</span>${escapeHtml(colon)}`;
        if (m.startsWith("#") || /^\d/.test(m)) return `<span class="tok-num">${escapeHtml(m)}</span>`;
        return escapeHtml(m);
      });
      el.innerHTML = out;
    });
  }

  function initJsJsxHighlight() {
    const keywords = new Set([
      "import", "export", "default", "from", "const", "let", "var", "function", "return",
      "async", "await", "if", "else", "for", "of", "in", "while", "switch", "case", "break",
      "continue", "try", "catch", "finally", "throw", "new", "typeof", "instanceof", "void",
      "true", "false", "null", "undefined", "class", "extends", "super", "static", "this",
      "constructor", "get", "set", "delete"
    ]);
    const hooksAndBuiltins = new Set([
      "useState", "useEffect", "useRef", "useMemo", "useCallback", "useContext", "useReducer",
      "createContext", "memo", "Promise", "Array", "Object", "Map", "Set", "JSON", "Error",
      "AbortController", "fetch", "console", "document", "window", "localStorage", "structuredClone"
    ]);

    document.querySelectorAll("pre code.lang-js, pre code.lang-jsx").forEach((el) => {
      const lines = el.textContent.split("\n");
      el.innerHTML = lines.map((line) => {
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
        const escaped = codePart.replace(
          /\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Z][A-Za-z0-9]*|<\/?[a-z][a-z0-9-]*(?=[\s/>])|\b[A-Za-z_$][A-Za-z0-9_$]*\b|\b\d+(?:\.\d+)?\b|[&<>]/g,
          (m) => {
            if (m === "&" || m === "<" || m === ">") return escapeHtml(m);
            if (m.startsWith("/*")) return `<span class="tok-com">${escapeHtml(m)}</span>`;
            if (m.startsWith("'") || m.startsWith('"') || m.startsWith("`")) {
              return `<span class="tok-str">${escapeHtml(m)}</span>`;
            }
            if (m.startsWith("<")) {
              const prefix = m.startsWith("</") ? "</" : "<";
              const name = m.slice(prefix.length);
              return `${escapeHtml(prefix)}<span class="tok-tag">${escapeHtml(name)}</span>`;
            }
            if (/^\d/.test(m)) return `<span class="tok-num">${m}</span>`;
            if (keywords.has(m)) return `<span class="tok-kw">${m}</span>`;
            if (hooksAndBuiltins.has(m)) return `<span class="tok-fn">${m}</span>`;
            return m;
          }
        );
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
      activate("stage1");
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
    initHtmlHighlight();
    initCssHighlight();
    initJsJsxHighlight();
    initCodeCopy();
    initQuizzes();
    initReveals();
    initCompleteButton();
    initChecklists();
    initPortalStageTabs();
    updatePortalProgress();
  });
})();
