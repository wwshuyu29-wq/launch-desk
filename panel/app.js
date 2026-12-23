(function () {
  "use strict";

  const STORE_KEY = "launch_desk_v1";
  const hasHostStorage = () => Boolean(window.orca && window.orca.host && window.orca.host.storage);
  const detectLang = () => (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";

  const PRESETS = {
    creator: {
      id: "creator",
      name: { zh: "内容分发", en: "Creator Ops" },
      channels: [
        { id: "short_a", short: { zh: "短视频A", en: "Short A" }, full: { zh: "主短视频", en: "Primary Short Video" }, target: 1 },
        { id: "short_b", short: { zh: "短视频B", en: "Short B" }, full: { zh: "矩阵副号", en: "Secondary Short Video" }, target: 1 },
        { id: "long", short: { zh: "长视频", en: "YouTube" }, full: { zh: "横屏长视频", en: "Long-form Video" }, target: 1 },
        { id: "carousel", short: { zh: "图文帖", en: "Carousel" }, full: { zh: "社媒图文帖", en: "Social Carousel" }, target: 1 },
        { id: "news", short: { zh: "长文", en: "Newsletter" }, full: { zh: "深度长文 / 通讯", en: "Article / Newsletter" }, target: 1 },
        { id: "x", short: { zh: "X", en: "X" }, full: { zh: "X 串推", en: "X Thread" }, target: 0 }
      ],
      tags: {
        zh: ["开头钩子弱", "口播太AI", "节奏太慢", "字幕错位", "画面太糊", "换封面", "合规风险"],
        en: ["Weak hook", "Robotic VO", "Slow pacing", "Caption drift", "Blurry clip", "Swap cover", "Policy risk"]
      },
      assets: [
        {
          id: "A1",
          title: { zh: "工作流实操第 1 期（16:9 横屏主片）", en: "Workflow Demo Ep.1 (16:9 master)" },
          spec: { zh: "3m50s · 1.2x 纯干声 · 4 尺寸封面就绪", en: "3m50s · 1.2x dry VO · 4 cover ratios ready" },
          channels: ["long", "short_a", "short_b", "x"],
          pub: ["long"]
        },
        {
          id: "A2",
          title: { zh: "60s 核心功能演示短片（V2 录屏版）", en: "60s Feature Walkthrough (V2 capture)" },
          spec: { zh: "9:16 竖屏 · 无水印 · 待审字幕停留", en: "9:16 vertical · clean capture · check captions" },
          channels: ["short_a", "short_b", "carousel"],
          pub: []
        },
        {
          id: "A3",
          title: { zh: "深度复盘长文 + 6 页图文卡片", en: "Deep-dive Essay + 6-card Carousel" },
          spec: { zh: "来源已核验 · 已全渠道同步", en: "Sources verified · shipped everywhere" },
          channels: ["news", "carousel", "x"],
          pub: ["news", "carousel", "x"]
        },
        {
          id: "A4",
          title: { zh: "数据可视化对比图（3:4 卡片版）", en: "Data Comparison Visual (3:4 pack)" },
          spec: { zh: "1080×1350 · 已校对 · 待排期分发", en: "1080×1350 · proofed · queued to ship" },
          channels: ["short_b", "carousel", "x"],
          pub: []
        }
      ],
      notes: {
        zh: { A2: [{ time: "00:12", tags: ["字幕错位"], text: "切镜稍快，字幕多停 0.8 秒。" }] },
        en: { A2: [{ time: "00:12", tags: ["Caption drift"], text: "Hold the caption 0.8s longer across the cut." }] }
      },
      sparks: {
        zh: [{ id: "s1", text: "对比型开头：先放 3 秒前后反差，再拆步骤。", time: "14:20", channelId: "short_a" }],
        en: [{ id: "s1", text: "Hook idea: 3-second before/after contrast before steps.", time: "14:20", channelId: "short_a" }]
      }
    },
    indie: {
      id: "indie",
      name: { zh: "产品发版", en: "Indie Launch" },
      channels: [
        { id: "gh", short: { zh: "GitHub", en: "GitHub" }, full: { zh: "GitHub Release", en: "GitHub Release" }, target: 1 },
        { id: "ph", short: { zh: "PH", en: "PH" }, full: { zh: "Product Hunt", en: "Product Hunt" }, target: 1 },
        { id: "x", short: { zh: "X", en: "X" }, full: { zh: "X / Build in Public", en: "X / Build in Public" }, target: 1 },
        { id: "disc", short: { zh: "社区", en: "Discord" }, full: { zh: "Discord / 用户群", en: "Discord / Community" }, target: 1 },
        { id: "docs", short: { zh: "更新日志", en: "Changelog" }, full: { zh: "官网 / 更新日志", en: "Website / Changelog" }, target: 1 }
      ],
      tags: {
        zh: ["UI 对齐歪", "文案太AI", "缺空态引导", "对比度差", "需补录屏", "链接待核"],
        en: ["UI misaligned", "AI-ish copy", "Missing empty state", "Low contrast", "Needs demo clip", "Check link"]
      },
      assets: [
        {
          id: "L1",
          title: { zh: "v1.0 发布演示短片（45s）", en: "v1.0 Launch Demo Clip (45s)" },
          spec: { zh: "1080p · 深浅双色切换 · 待看结尾 CTA", en: "1080p · dark/light toggle · verify end CTA" },
          channels: ["ph", "x", "disc"],
          pub: []
        },
        {
          id: "L2",
          title: { zh: "Release Notes 与权限说明", en: "Release Notes & Permissions" },
          spec: { zh: "最小权限已审 · 已上线 GitHub", en: "Minimal permissions verified · live on GitHub" },
          channels: ["gh", "docs", "disc"],
          pub: ["gh", "docs"]
        },
        {
          id: "L3",
          title: { zh: "1600×1000 商店封面与社交卡", en: "1600×1000 Store Cover & OG Card" },
          spec: { zh: "哑光炭黑×焦橙 · 待发 PH / X", en: "Matte charcoal & burnt orange · queued" },
          channels: ["ph", "x", "docs"],
          pub: []
        }
      ],
      notes: { zh: {}, en: {} },
      sparks: {
        zh: [{ id: "s2", text: "首评模板：直接对比旧流程省下的步骤，不吹大词。", time: "10:05", channelId: "ph" }],
        en: [{ id: "s2", text: "First comment: show exact steps saved, skip buzzwords.", time: "10:05", channelId: "ph" }]
      }
    },
    blank: {
      id: "blank",
      name: { zh: "空白工作台", en: "Blank Slate" },
      channels: [
        { id: "main", short: { zh: "主渠道", en: "Primary" }, full: { zh: "主发布渠道", en: "Primary Channel" }, target: 1 },
        { id: "alt", short: { zh: "副渠道", en: "Secondary" }, full: { zh: "同步渠道", en: "Secondary Channel" }, target: 1 }
      ],
      tags: {
        zh: ["开头太弱", "细节待修", "换封面"],
        en: ["Weak hook", "Needs polish", "Swap cover"]
      },
      assets: [],
      notes: { zh: {}, en: {} },
      sparks: { zh: [], en: [] }
    }
  };

  const I18N = {
    zh: {
      tabAssets: "成品矩阵", tabToday: "今日分发", tabSparks: "灵感池",
      fltAll: "全部", fltPending: "待发", fltPartial: "半发", fltShipped: "已全发", fltReview: "有批注",
      searchPh: "搜索成品、规格、批注…",
      doneWord: "已全发", partWord: "半发", reviewBtn: "审片", notesWord: "批注",
      back: "← 返回", backMatrix: "← 返回成品矩阵",
      newTitle: "新建成品", fieldTitle: "成品标题", titlePh: "例如：第 2 期功能演示短片",
      fieldSpec: "规格 / 备注（可选）", specPh: "例如：16:9 · 2m30s · 纯干声",
      fieldTargets: "目标分发渠道（可多选）", saveBtn: "保存成品", cancelBtn: "取消",
      needTitle: "请先填写成品标题",
      channelsLbl: "目标渠道与发布勾选", reviewLbl: "本地视频 / 图片审片",
      dropHint: "拖入或点击选择本地 .mp4 / .webm / 图片（不上传、1x–2x 倍速打点）",
      pinTime: "记秒数", replace: "换文件", tagsLbl: "一键诊断标签", addTag: "+ 新标签",
      tagPh: "输入新标签，回车添加",
      notePh: "写具体修改意见，回车或点加入…", addNote: "+ 加入返修清单",
      copyBrief: "复制返修工单", delAsset: "删除成品", confirmDel: "确认删除？",
      stockMissing: (n, names) => `今日还缺 <strong>${n}</strong> 个必发渠道：${names}。点右侧直达对应库存成品。`,
      stockOk: "今日必发渠道已全部达成！",
      stockRec: "推荐补粮：", noStock: "暂无待发库存", jumpReview: "去审",
      newDayBtn: "开启新的一天", newDayDone: "已清空今日打卡（库存与配置已保留）",
      sparkPh: "随手记一条灵感 / 对标链接，回车入池…", addSpark: "+ 入池", sendSpark: "复制投喂",
      checkinBtn: "复制今日打卡", copiedCheckin: "已复制通用 Markdown 打卡",
      copiedBrief: "已复制返修工单，粘贴给任意 Agent 即可", copiedSpark: "已复制灵感投喂指令",
      idle: "工作区空闲",
      mManage: "管理渠道与标签…", mThemeLight: "切换到浅色", mThemeDark: "切换到深色",
      mLang: "Switch to English", mExport: "导出 JSON 备份", mImport: "导入 JSON 备份", mReset: "恢复当前预设示例",
      manageTitle: "渠道、标签与预设管理",
      mgrChannels: "渠道列表（简称 / 全称 / 日更目标，0=按需）",
      addChannelBtn: "+ 添加渠道", chShortPh: "简称", chFullPh: "渠道全称",
      mgrTags: "诊断标签（点 × 删除）",
      mgrPresets: "切换预设（将替换为对应示例结构）",
      applyPreset: "载入预设",
      targetWord: (t, c) => t > 0 ? `${c}/${t}` : "按需", doneTag: "已达成",
      emptyAssets: "暂无匹配成品。点右上角 + 新建一条。",
      emptySparks: "暂无灵感。随手记下钩子、参考链接或发版想法。",
      placeholderNote: "锁定 ", addedNote: "已加入返修清单", pickTagFirst: "先点标签或写一句意见",
      exported: "已导出 JSON 备份", imported: "已恢复 JSON 备份", badJson: "备份文件格式不对",
      resetConfirmAgain: "再点一次确认重置示例", resetDone: "已恢复当前预设示例"
    },
    en: {
      tabAssets: "Matrix", tabToday: "Today", tabSparks: "Sparks",
      fltAll: "All", fltPending: "Pending", fltPartial: "Partial", fltShipped: "Shipped", fltReview: "Notes",
      searchPh: "Filter assets, specs, notes…",
      doneWord: "shipped", partWord: "partial", reviewBtn: "Review", notesWord: "notes",
      back: "← Back", backMatrix: "← Back to matrix",
      newTitle: "New deliverable", fieldTitle: "Title", titlePh: "e.g. v1.1 walkthrough clip",
      fieldSpec: "Format / spec (optional)", specPh: "e.g. 16:9 · 2m30s · dry VO",
      fieldTargets: "Target channels", saveBtn: "Save deliverable", cancelBtn: "Cancel",
      needTitle: "Enter a title first",
      channelsLbl: "Channels & shipped status", reviewLbl: "Local artifact review",
      dropHint: "Drop or pick a local .mp4 / .webm / image (zero uploads, 1x–2x)",
      pinTime: "Pin time", replace: "Replace", tagsLbl: "One-tap diagnostic tags", addTag: "+ Tag",
      tagPh: "New tag, press Enter",
      notePh: "Add a specific revision note…", addNote: "+ Add to queue",
      copyBrief: "Copy revision brief", delAsset: "Delete", confirmDel: "Confirm?",
      stockMissing: (n, names) => `<strong>${n}</strong> scheduled channel(s) still open today: ${names}.`,
      stockOk: "All daily channel targets hit!",
      stockRec: "Suggested stock: ", noStock: "No unpublished stock left", jumpReview: "Review",
      newDayBtn: "Start new day", newDayDone: "Daily check-ins cleared",
      sparkPh: "Capture a hook, link, or launch spark…", addSpark: "+ Save", sendSpark: "Copy brief",
      checkinBtn: "Copy check-in", copiedCheckin: "Markdown check-in copied",
      copiedBrief: "Revision brief copied for any agent", copiedSpark: "Spark brief copied",
      idle: "Workspace idle",
      mManage: "Manage channels & tags…", mThemeLight: "Light mode", mThemeDark: "Dark mode",
      mLang: "切换中文", mExport: "Export JSON backup", mImport: "Import JSON backup", mReset: "Reset sample data",
      manageTitle: "Channels, tags & presets",
      mgrChannels: "Channels (short / full name / daily target, 0=ad-hoc)",
      addChannelBtn: "+ Add channel", chShortPh: "Short", chFullPh: "Channel name",
      mgrTags: "Diagnostic tags (click × to remove)",
      mgrPresets: "Load workspace preset (replaces sample data)",
      applyPreset: "Load preset",
      targetWord: (t, c) => t > 0 ? `${c}/${t}` : "Ad-hoc", doneTag: "Done",
      emptyAssets: "No matching deliverables. Press + to create one.",
      emptySparks: "No sparks yet. Save a hook, reference URL, or launch idea.",
      placeholderNote: "Pinned ", addedNote: "Added to revision queue", pickTagFirst: "Select a tag or write a note first",
      exported: "JSON backup exported", imported: "JSON backup restored", badJson: "Invalid backup file",
      resetConfirmAgain: "Click again to confirm reset", resetDone: "Sample data restored"
    }
  };

  function seed(presetId = "creator", lang = detectLang(), theme = "dark") {
    const p = PRESETS[presetId] || PRESETS.creator;
    return {
      presetId: p.id,
      lang,
      theme,
      channels: p.channels.map((c) => ({ id: c.id, short: c.short[lang], full: c.full[lang], target: c.target })),
      tags: [...p.tags[lang]],
      assets: p.assets.map((a) => ({ id: a.id, title: a.title[lang], spec: a.spec[lang], channels: [...a.channels], pub: [...a.pub] })),
      dailyCounts: {}, // { channelId: number }
      notes: JSON.parse(JSON.stringify(p.notes[lang] || {})),
      sparks: (p.sparks[lang] || []).map((s) => ({ ...s })),
      nextSeq: p.assets.length + 1
    };
  }

  let data = seed("creator", detectLang(), "dark");
  let ui = {
    tab: "assets",
    view: "main", // main | review | create | manage
    filter: "all", // all | pending | partial | shipped | review
    searchOpen: false,
    query: "",
    reviewId: null,
    mediaUrl: null,
    mediaName: "",
    mediaIsImage: false,
    speed: 1,
    draftTags: [],
    draftTime: "",
    addingTag: false,
    confirmDeleteId: null,
    confirmReset: false,
    createTargets: [],
    workspace: null,
    agents: []
  };

  const t = (k) => (I18N[data.lang] || I18N.en)[k];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const noteLabel = (n) => data.lang === "zh" ? `${n} 批注` : `${n} ${n === 1 ? "note" : "notes"}`;
  const fmtTime = (sec) => (!isFinite(sec) || sec < 0) ? "00:00" : `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  const chById = (id) => data.channels.find((c) => c.id === id) || { id, short: id, full: id, target: 0 };

  function normalize(v) {
    if (!v || typeof v !== "object" || !Array.isArray(v.assets) || !Array.isArray(v.channels)) return null;
    return {
      presetId: PRESETS[v.presetId] ? v.presetId : "creator",
      lang: v.lang === "zh" || v.lang === "en" ? v.lang : detectLang(),
      theme: v.theme === "light" ? "light" : "dark",
      channels: v.channels,
      tags: Array.isArray(v.tags) ? v.tags : [],
      assets: v.assets,
      dailyCounts: v.dailyCounts && typeof v.dailyCounts === "object" ? v.dailyCounts : {},
      notes: v.notes && typeof v.notes === "object" ? v.notes : {},
      sparks: Array.isArray(v.sparks) ? v.sparks : [],
      nextSeq: Number.isFinite(v.nextSeq) ? v.nextSeq : v.assets.length + 1
    };
  }

  async function loadData() {
    try {
      if (hasHostStorage()) {
        const v = normalize(await window.orca.host.storage.get(STORE_KEY));
        if (v) { data = v; return; }
      }
    } catch {}
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const v = normalize(JSON.parse(raw));
        if (v) data = v;
      }
    } catch {}
  }

  async function saveData() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
    try { if (hasHostStorage()) await window.orca.host.storage.set(STORE_KEY, data); } catch {}
  }

  async function readHost() {
    if (!window.orca || !window.orca.host) return;
    try { if (window.orca.host.workspace?.readContext) ui.workspace = await window.orca.host.workspace.readContext(); } catch {}
    try {
      if (window.orca.host.agents?.list) {
        const list = await window.orca.host.agents.list();
        ui.agents = Array.isArray(list) ? list : (list?.agents || []);
      }
    } catch {}
    renderFooter();
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch {}
      ta.remove();
    }
  }

  function assetState(a) {
    const validIds = new Set(data.channels.map((c) => c.id));
    const chs = (a.channels || []).filter((id) => validIds.has(id));
    const pub = (a.pub || []).filter((id) => chs.includes(id));
    if (chs.length > 0 && pub.length >= chs.length) return "shipped";
    if (pub.length > 0) return "partial";
    return "pending";
  }

  function chDone(c) {
    const cnt = Number(data.dailyCounts[c.id] || 0);
    return c.target > 0 ? cnt >= c.target : cnt > 0;
  }

  function applyChrome() {
    document.documentElement.lang = data.lang === "zh" ? "zh-CN" : "en";
    document.documentElement.classList.toggle("dark", data.theme !== "light");
    const p = PRESETS[data.presetId] || PRESETS.creator;
    document.getElementById("presetLabel").textContent = p.name[data.lang];
    document.getElementById("copyCheckinBtn").textContent = t("checkinBtn");
    document.getElementById("searchIn").placeholder = t("searchPh");
    document.getElementById("searchWrap").hidden = !ui.searchOpen || ui.view !== "main" || ui.tab !== "assets";

    document.getElementById("mManage").textContent = t("mManage");
    document.getElementById("mTheme").textContent = data.theme === "light" ? t("mThemeDark") : t("mThemeLight");
    document.getElementById("mLang").textContent = t("mLang");
    document.getElementById("mExport").textContent = t("mExport");
    document.getElementById("mImport").textContent = t("mImport");
    document.getElementById("mReset").textContent = ui.confirmReset ? t("resetConfirmAgain") : t("mReset");

    document.getElementById("presetMenu").innerHTML = Object.values(PRESETS).map((pr) => `
      <button class="pop-item ${pr.id === data.presetId ? "on" : ""}" data-sw-preset="${pr.id}" type="button">
        <span>${pr.name[data.lang]}</span>
        <span style="font-size:10px;opacity:0.6;">${pr.id === data.presetId ? "✓" : ""}</span>
      </button>
    `).join("") + `<div class="pop-sep"></div><button class="pop-item" id="pmOpenManage" type="button">${t("mManage")}</button>`;

    document.querySelectorAll("[data-sw-preset]").forEach((b) => {
      b.onclick = async () => {
        data = seed(b.dataset.swPreset, data.lang, data.theme);
        ui.view = "main"; ui.reviewId = null; ui.draftTags = []; ui.draftTime = ""; ui.confirmReset = false;
        document.getElementById("presetMenu").hidden = true;
        await saveData(); render();
      };
    });
    const om = document.getElementById("pmOpenManage");
    if (om) om.onclick = () => { document.getElementById("presetMenu").hidden = true; ui.view = "manage"; render(); };
  }

  function renderRibbon() {
    const total = data.assets.length;
    let shipped = 0, partial = 0, pending = 0, openNotes = 0;
    for (const a of data.assets) {
      const s = assetState(a);
      if (s === "shipped") shipped++; else if (s === "partial") partial++; else pending++;
      openNotes += (data.notes[a.id] || []).length;
    }
    const sched = data.channels.filter((c) => c.target > 0);
    const hit = sched.filter(chDone).length;
    const seg = (n, cls) => n ? `<div class="bar-seg ${cls}" style="width:${(n / total) * 100}%"></div>` : "";
    document.getElementById("ribbon").innerHTML = `
      <div class="bar-track">${total ? seg(shipped, "seg-done") + seg(partial, "seg-part") + seg(pending, "seg-idle") : `<div class="bar-seg seg-idle" style="width:100%"></div>`}</div>
      <div class="ribbon-meta">
        <span>${shipped}/${total} ${t("doneWord")}${partial ? ` · ${partial} ${t("partWord")}` : ""}</span>
        <span class="ribbon-right">
          <span class="rm-item"><span class="dot d-done"></span>${hit}/${sched.length || data.channels.length}</span>
          ${openNotes ? `<span class="rm-item"><span class="dot d-accent"></span>${noteLabel(openNotes)}</span>` : ""}
        </span>
      </div>
    `;
  }

  function renderTabs() {
    const tabsEl = document.getElementById("tabs");
    tabsEl.hidden = ui.view !== "main";
    if (ui.view !== "main") return;
    const sched = data.channels.filter((c) => c.target > 0);
    const hit = sched.filter(chDone).length;
    const defs = [
      ["assets", t("tabAssets"), data.assets.length],
      ["today", t("tabToday"), `${hit}/${sched.length || data.channels.length}`],
      ["sparks", t("tabSparks"), data.sparks.length]
    ];
    tabsEl.innerHTML = defs.map(([k, lbl, cnt]) =>
      `<button class="tab ${ui.tab === k ? "active" : ""}" data-tab="${k}" type="button">${lbl}<span class="tab-cnt">${cnt}</span></button>`
    ).join("");
    tabsEl.querySelectorAll("[data-tab]").forEach((b) => {
      b.onclick = () => { ui.tab = b.dataset.tab; ui.view = "main"; render(); };
    });
  }

  function renderFooter() {
    const el = document.getElementById("footStatus");
    const active = ui.agents.filter((a) => a.state === "working" || a.state === "waiting" || a.state === "blocked");
    if (active.length) {
      el.innerHTML = `<span class="dot d-accent"></span><span>${esc(active[0].title || active[0].agent || "Agent")} · ${esc(active[0].state)}</span>`;
    } else if (ui.workspace?.displayName) {
      el.innerHTML = `<span class="dot d-done"></span><span>${esc(ui.workspace.displayName)}</span>`;
    } else {
      el.innerHTML = `<span class="dot d-todo"></span><span>${t("idle")}</span>`;
    }
  }

  function loadMediaFile(file) {
    if (!file) return;
    if (ui.mediaUrl) URL.revokeObjectURL(ui.mediaUrl);
    ui.mediaUrl = URL.createObjectURL(file);
    ui.mediaName = file.name;
    ui.mediaIsImage = file.type.startsWith("image/");
    render();
  }

  function renderCreateSheet(root) {
    if (!ui.createTargets.length) ui.createTargets = data.channels.slice(0, Math.min(3, data.channels.length)).map((c) => c.id);
    root.innerHTML = `
      <div class="sheet">
        <div class="back-bar">
          <button class="back-btn" id="cancelCreateBtn" type="button">${t("back")}</button>
          <span style="font-size:11px;color:var(--fg-3);">${t("newTitle")}</span>
        </div>
        <label class="field-lbl">${t("fieldTitle")}</label>
        <input class="field-in" id="newTitleIn" type="text" placeholder="${t("titlePh")}" autofocus />
        <label class="field-lbl">${t("fieldSpec")}</label>
        <input class="field-in" id="newSpecIn" type="text" placeholder="${t("specPh")}" />
        <label class="field-lbl">${t("fieldTargets")}</label>
        <div class="ch-row" style="margin-top:0;margin-bottom:14px;">
          ${data.channels.map((c) => {
            const on = ui.createTargets.includes(c.id);
            return `<button class="ch-chip ${on ? "target-on" : ""}" data-ct="${esc(c.id)}" type="button">${on ? "✓ " : ""}${esc(c.full)}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="txt-btn" id="cancelCreateBtn2" type="button">${t("cancelBtn")}</button>
          <button class="txt-btn pri" id="saveCreateBtn" type="button">${t("saveBtn")}</button>
        </div>
      </div>
    `;
    const close = () => { ui.view = "main"; ui.createTargets = []; render(); };
    document.getElementById("cancelCreateBtn").onclick = close;
    document.getElementById("cancelCreateBtn2").onclick = close;
    root.querySelectorAll("[data-ct]").forEach((b) => {
      b.onclick = () => {
        const cid = b.dataset.ct;
        ui.createTargets = ui.createTargets.includes(cid) ? ui.createTargets.filter((x) => x !== cid) : [...ui.createTargets, cid];
        const curT = document.getElementById("newTitleIn").value;
        const curS = document.getElementById("newSpecIn").value;
        renderCreateSheet(root);
        document.getElementById("newTitleIn").value = curT;
        document.getElementById("newSpecIn").value = curS;
      };
    });
    const save = async () => {
      const title = document.getElementById("newTitleIn").value.trim();
      if (!title) { toast(t("needTitle")); document.getElementById("newTitleIn").focus(); return; }
      const spec = document.getElementById("newSpecIn").value.trim();
      const prefix = data.presetId === "indie" ? "L" : "A";
      const id = prefix + (data.nextSeq++);
      data.assets.unshift({ id, title, spec, channels: [...ui.createTargets], pub: [] });
      ui.createTargets = [];
      ui.tab = "assets"; ui.view = "main"; ui.filter = "all";
      await saveData(); render();
    };
    document.getElementById("saveCreateBtn").onclick = save;
    document.getElementById("newTitleIn").onkeydown = (e) => { if (e.key === "Enter") save(); if (e.key === "Escape") close(); };
  }

  function renderManageSheet(root) {
    root.innerHTML = `
      <div class="sheet">
        <div class="back-bar">
          <button class="back-btn" id="backMgrBtn" type="button">${t("back")}</button>
          <span style="font-size:11px;color:var(--fg-3);">${t("manageTitle")}</span>
        </div>

        <div class="sec-lbl"><span>${t("mgrChannels")}</span></div>
        <div>
          ${data.channels.map((c, idx) => `
            <div class="mgr-row">
              <input class="field-in" data-ch-short="${idx}" value="${esc(c.short)}" placeholder="${t("chShortPh")}" />
              <input class="field-in" data-ch-full="${idx}" value="${esc(c.full)}" placeholder="${t("chFullPh")}" />
              <input class="field-in mgr-num" data-ch-tgt="${idx}" type="number" min="0" max="9" value="${Number(c.target || 0)}" />
              <button class="note-del" data-ch-del="${idx}" type="button" title="Delete">✕</button>
            </div>
          `).join("")}
        </div>
        <div style="margin-top:8px;">
          <button class="txt-btn" id="mgrAddChBtn" type="button">${t("addChannelBtn")}</button>
        </div>

        <div class="sec-lbl" style="margin-top:16px;"><span>${t("mgrTags")}</span></div>
        <div class="tags-wrap">
          ${data.tags.map((tg, i) => `
            <span class="qtag" style="cursor:default;">
              <span>${esc(tg)}</span>
              <span class="qtag-x" data-mgr-del-tag="${i}" style="cursor:pointer;">×</span>
            </span>
          `).join("")}
        </div>
        <div class="mini-inline">
          <input class="field-in" id="mgrTagIn" type="text" placeholder="${t("tagPh")}" />
          <button class="txt-btn pri" id="mgrTagAddBtn" type="button">${t("addTag")}</button>
        </div>

        <div class="sec-lbl" style="margin-top:16px;"><span>${t("mgrPresets")}</span></div>
        <div class="tags-wrap">
          ${Object.values(PRESETS).map((pr) => `
            <button class="txt-btn ${pr.id === data.presetId ? "pri" : ""}" data-mgr-preset="${pr.id}" type="button">${pr.name[data.lang]}</button>
          `).join("")}
        </div>
      </div>
    `;

    document.getElementById("backMgrBtn").onclick = () => { ui.view = "main"; render(); };
    root.querySelectorAll("[data-ch-short]").forEach((el) => {
      el.onchange = async () => { data.channels[Number(el.dataset.chShort)].short = el.value.trim() || "Ch"; await saveData(); };
    });
    root.querySelectorAll("[data-ch-full]").forEach((el) => {
      el.onchange = async () => { data.channels[Number(el.dataset.chFull)].full = el.value.trim() || "Channel"; await saveData(); };
    });
    root.querySelectorAll("[data-ch-tgt]").forEach((el) => {
      el.onchange = async () => {
        const n = Math.max(0, Math.min(9, parseInt(el.value, 10) || 0));
        data.channels[Number(el.dataset.chTgt)].target = n;
        await saveData(); renderRibbon();
      };
    });
    root.querySelectorAll("[data-ch-del]").forEach((el) => {
      el.onclick = async () => {
        const removed = data.channels.splice(Number(el.dataset.chDel), 1)[0];
        if (removed) {
          delete data.dailyCounts[removed.id];
          data.assets.forEach((a) => {
            a.channels = (a.channels || []).filter((id) => id !== removed.id);
            a.pub = (a.pub || []).filter((id) => id !== removed.id);
          });
        }
        await saveData(); render();
      };
    });
    document.getElementById("mgrAddChBtn").onclick = async () => {
      data.channels.push({ id: "c" + Date.now().toString(36), short: data.lang === "zh" ? "新渠道" : "New", full: data.lang === "zh" ? "新发布渠道" : "New Channel", target: 1 });
      await saveData(); render();
    };
    const addTag = async () => {
      const val = document.getElementById("mgrTagIn").value.trim();
      if (!val || data.tags.includes(val)) return;
      data.tags.push(val);
      await saveData(); render();
    };
    document.getElementById("mgrTagAddBtn").onclick = addTag;
    document.getElementById("mgrTagIn").onkeydown = (e) => { if (e.key === "Enter") addTag(); };
    root.querySelectorAll("[data-mgr-del-tag]").forEach((el) => {
      el.onclick = async () => { data.tags.splice(Number(el.dataset.mgrDelTag), 1); await saveData(); render(); };
    });
    root.querySelectorAll("[data-mgr-preset]").forEach((el) => {
      el.onclick = async () => {
        data = seed(el.dataset.mgrPreset, data.lang, data.theme);
        ui.view = "main"; await saveData(); render();
      };
    });
  }

  function renderDrawer(root, a) {
    const notes = data.notes[a.id] || [];
    const pub = a.pub || [];
    const validIds = new Set(data.channels.map((c) => c.id));
    const targetChs = (a.channels || []).filter((id) => validIds.has(id));

    root.innerHTML = `
      <div class="detail">
        <div class="back-bar">
          <button class="back-btn" id="backBtn" type="button">${t("backMatrix")}</button>
          <span class="asset-code">${esc(a.id)}</span>
        </div>
        <input class="detail-title" id="dTitle" value="${esc(a.title)}" />
        <input class="detail-spec" id="dSpec" value="${esc(a.spec || "")}" placeholder="${t("specPh")}" />

        <div class="sec-lbl"><span>${t("channelsLbl")}</span><span style="font-family:var(--mono);font-size:10px;">${pub.filter((id) => targetChs.includes(id)).length}/${targetChs.length}</span></div>
        <div class="ch-row" style="margin-top:0;margin-bottom:8px;">
          ${data.channels.map((c) => {
            const on = pub.includes(c.id);
            return `<button class="ch-chip ${on ? "pub" : ""}" data-dch="${esc(c.id)}" type="button">${on ? "✓ " : ""}${esc(c.full)}</button>`;
          }).join("")}
        </div>

        <div class="sec-lbl"><span>${t("reviewLbl")}</span></div>
        ${ui.mediaUrl ? `
          <div class="vid-box">
            ${ui.mediaIsImage ? `<img src="${ui.mediaUrl}" alt="" />` : `<video id="revVid" src="${ui.mediaUrl}" controls playsinline></video>`}
            <div class="spd-bar">
              <span style="font-family:var(--mono);font-size:10px;color:var(--fg-3);max-width:155px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ui.mediaName)}</span>
              <div class="spd-grp">
                ${ui.mediaIsImage ? "" : [1, 1.25, 1.5, 2].map((s) => `<button class="spd ${ui.speed === s ? "active" : ""}" data-spd="${s}" type="button">${s}x</button>`).join("")}
                ${ui.mediaIsImage ? "" : `<button class="txt-btn" id="pinBtn" type="button" style="padding:2px 7px;font-size:10.5px;">${t("pinTime")}</button>`}
                <button class="txt-btn" id="chgBtn" type="button" style="padding:2px 7px;font-size:10.5px;">${t("replace")}</button>
              </div>
            </div>
          </div>
        ` : `<div class="dropzone" id="dz">${t("dropHint")}</div>`}
        <input type="file" id="mediaIn" accept="video/*,image/*" hidden />

        <div class="sec-lbl"><span>${t("tagsLbl")}</span></div>
        <div class="tags-wrap">
          ${data.tags.map((tg, i) => `
            <button class="qtag ${ui.draftTags.includes(tg) ? "on" : ""}" data-qt="${esc(tg)}" type="button">
              <span>${esc(tg)}</span>
              <span class="qtag-x" data-rm-tg="${i}">×</span>
            </button>
          `).join("")}
          <button class="qtag add" id="toggleTagInBtn" type="button">${t("addTag")}</button>
        </div>
        ${ui.addingTag ? `
          <div class="mini-inline">
            <input class="field-in" id="inlineTagIn" type="text" placeholder="${t("tagPh")}" autofocus />
            <button class="txt-btn pri" id="inlineTagSave" type="button">${t("saveBtn")}</button>
          </div>
        ` : ""}

        <textarea class="fb-in" id="noteIn" placeholder="${ui.draftTime ? `[${ui.draftTime}] ` : ""}${t("notePh")}"></textarea>
        <div class="fb-actions">
          <button class="txt-btn pri" id="addNoteBtn" type="button">${t("addNote")}</button>
          <span style="font-family:var(--mono);font-size:10.5px;color:var(--accent);">${ui.draftTime ? t("placeholderNote") + ui.draftTime : ""}</span>
        </div>

        ${notes.length ? `
          <ul class="note-list">
            ${notes.map((n, i) => `
              <li class="note-item">
                ${n.time ? `<button class="ts-pill" data-seek="${esc(n.time)}" type="button">${esc(n.time)}</button>` : ""}
                <span class="note-txt">${n.tags?.length ? `<strong>[${esc(n.tags.join(" / "))}]</strong> ` : ""}${esc(n.text)}</span>
                <button class="note-del" data-del-n="${i}" type="button">✕</button>
              </li>
            `).join("")}
          </ul>
        ` : ""}

        <div class="drawer-foot">
          <button class="txt-btn ${ui.confirmDeleteId === a.id ? "danger-btn" : "ghost-del"}" id="delAssetBtn" type="button">
            ${ui.confirmDeleteId === a.id ? t("confirmDel") : t("delAsset")}
          </button>
          <button class="txt-btn pri" id="copyBriefBtn" type="button">${t("copyBrief")}</button>
        </div>
      </div>
    `;

    document.getElementById("backBtn").onclick = () => { ui.view = "main"; ui.reviewId = null; ui.confirmDeleteId = null; render(); };
    document.getElementById("dTitle").onchange = async (e) => { const v = e.target.value.trim(); if (v) { a.title = v; await saveData(); } };
    document.getElementById("dSpec").onchange = async (e) => { a.spec = e.target.value.trim(); await saveData(); };

    root.querySelectorAll("[data-dch]").forEach((b) => {
      b.onclick = async () => {
        const cid = b.dataset.dch;
        a.channels = a.channels || [];
        if (!a.channels.includes(cid)) a.channels.push(cid);
        const set = new Set(a.pub || []);
        if (set.has(cid)) set.delete(cid); else set.add(cid);
        a.pub = [...set];
        await saveData(); render();
      };
    });

    const picker = document.getElementById("mediaIn");
    picker.onchange = (e) => loadMediaFile(e.target.files[0]);
    const dz = document.getElementById("dz");
    if (dz) {
      dz.onclick = () => picker.click();
      dz.ondragover = (e) => { e.preventDefault(); dz.classList.add("drag"); };
      dz.ondragleave = () => dz.classList.remove("drag");
      dz.ondrop = (e) => { e.preventDefault(); dz.classList.remove("drag"); loadMediaFile(e.dataTransfer.files[0]); };
    }
    const chg = document.getElementById("chgBtn"); if (chg) chg.onclick = () => picker.click();
    const vid = document.getElementById("revVid");
    if (vid) {
      vid.playbackRate = ui.speed;
      root.querySelectorAll("[data-spd]").forEach((b) => { b.onclick = () => { ui.speed = Number(b.dataset.spd); vid.playbackRate = ui.speed; render(); }; });
      document.getElementById("pinBtn").onclick = () => { vid.pause(); ui.draftTime = fmtTime(vid.currentTime); render(); document.getElementById("noteIn")?.focus(); };
    }
    root.querySelectorAll("[data-seek]").forEach((b) => {
      b.onclick = () => {
        const vEl = document.getElementById("revVid"); if (!vEl) return;
        const [m, s] = b.dataset.seek.split(":").map(Number); vEl.currentTime = (m || 0) * 60 + (s || 0);
      };
    });
    root.querySelectorAll("[data-rm-tg]").forEach((x) => {
      x.onclick = async (e) => {
        e.stopPropagation();
        const removed = data.tags.splice(Number(x.dataset.rmTg), 1)[0];
        ui.draftTags = ui.draftTags.filter((tg) => tg !== removed);
        await saveData(); render();
      };
    });
    root.querySelectorAll("[data-qt]").forEach((b) => {
      b.onclick = () => {
        const tg = b.dataset.qt;
        ui.draftTags = ui.draftTags.includes(tg) ? ui.draftTags.filter((x) => x !== tg) : [...ui.draftTags, tg];
        render();
      };
    });
    document.getElementById("toggleTagInBtn").onclick = () => { ui.addingTag = !ui.addingTag; render(); };
    if (ui.addingTag) {
      const saveNewTag = async () => {
        const val = document.getElementById("inlineTagIn").value.trim();
        if (val && !data.tags.includes(val)) data.tags.push(val);
        ui.addingTag = false;
        await saveData(); render();
      };
      document.getElementById("inlineTagSave").onclick = saveNewTag;
      document.getElementById("inlineTagIn").onkeydown = (e) => { if (e.key === "Enter") saveNewTag(); if (e.key === "Escape") { ui.addingTag = false; render(); } };
    }
    document.getElementById("addNoteBtn").onclick = async () => {
      const txt = document.getElementById("noteIn").value.trim();
      if (!txt && !ui.draftTags.length) { toast(t("pickTagFirst")); return; }
      data.notes[a.id] = [...(data.notes[a.id] || []), { time: ui.draftTime, tags: [...ui.draftTags], text: txt }];
      ui.draftTags = []; ui.draftTime = "";
      await saveData(); toast(t("addedNote")); render();
    };
    root.querySelectorAll("[data-del-n]").forEach((b) => {
      b.onclick = async () => { data.notes[a.id] = (data.notes[a.id] || []).filter((_, i) => i !== Number(b.dataset.delN)); await saveData(); render(); };
    });
    document.getElementById("delAssetBtn").onclick = async () => {
      if (ui.confirmDeleteId !== a.id) { ui.confirmDeleteId = a.id; render(); return; }
      data.assets = data.assets.filter((x) => x.id !== a.id);
      delete data.notes[a.id];
      ui.confirmDeleteId = null; ui.reviewId = null; ui.view = "main";
      await saveData(); render();
    };
    document.getElementById("copyBriefBtn").onclick = () => {
      const curTxt = document.getElementById("noteIn").value.trim();
      const all = [...(data.notes[a.id] || [])];
      if (curTxt || ui.draftTags.length) all.push({ time: ui.draftTime, tags: [...ui.draftTags], text: curTxt });
      if (!all.length) { toast(t("pickTagFirst")); return; }
      const lines = all.map((n, i) => `${i + 1}. ${n.time ? `[${n.time}] ` : ""}${n.tags?.length ? `[${n.tags.join(" / ")}] ` : ""}${n.text}`).join("\n");
      copyText(`[Revision Brief · ${a.id} ${a.title}]\n${ui.mediaName ? `File: ${ui.mediaName}\n` : ""}Changes requested:\n${lines}`, t("copiedBrief"));
    };
  }

  function renderAssets(root) {
    const q = ui.query.trim().toLowerCase();
    const list = data.assets.filter((a) => {
      const s = assetState(a);
      const nCnt = (data.notes[a.id] || []).length;
      if (ui.filter === "pending" && s !== "pending") return false;
      if (ui.filter === "partial" && s !== "partial") return false;
      if (ui.filter === "shipped" && s !== "shipped") return false;
      if (ui.filter === "review" && nCnt === 0) return false;
      if (!q) return true;
      const notesTxt = (data.notes[a.id] || []).map((n) => `${n.text} ${(n.tags || []).join(" ")}`).join(" ");
      return `${a.id} ${a.title} ${a.spec || ""} ${notesTxt}`.toLowerCase().includes(q);
    });

    const filters = [
      ["all", t("fltAll")], ["pending", t("fltPending")], ["partial", t("fltPartial")],
      ["shipped", t("fltShipped")], ["review", t("fltReview")]
    ];

    root.innerHTML = `
      <div class="filters">
        ${filters.map(([k, lbl]) => `<button class="flt ${ui.filter === k ? "active" : ""}" data-flt="${k}" type="button">${lbl}</button>`).join("")}
      </div>
      ${list.length ? list.map((a) => {
        const s = assetState(a);
        const nCnt = (data.notes[a.id] || []).length;
        const validIds = new Set(data.channels.map((c) => c.id));
        const chs = (a.channels || []).filter((id) => validIds.has(id));
        return `
          <div class="row">
            <button class="ring ${s === "shipped" ? "ring-done" : (s === "partial" ? "ring-part" : "")}" data-all="${esc(a.id)}" type="button" style="margin-top:3px;"></button>
            <div class="row-mid">
              <div class="row-title ${s === "shipped" ? "muted" : ""} row-click" data-open="${esc(a.id)}">
                <span class="asset-code">${esc(a.id)}</span>${esc(a.title)}
              </div>
              ${a.spec ? `<div class="row-sub">${esc(a.spec)}</div>` : ""}
              <div class="ch-row">
                ${chs.map((cid) => {
                  const c = chById(cid);
                  const on = (a.pub || []).includes(cid);
                  return `<button class="ch-chip ${on ? "pub" : ""}" data-ach="${esc(a.id)}::${esc(cid)}" type="button">${on ? "✓ " : ""}${esc(c.short)}</button>`;
                }).join("")}
              </div>
            </div>
            <div class="row-r">
              <button class="rev-link ${nCnt ? "has-fb" : ""}" data-open="${esc(a.id)}" type="button">${nCnt ? noteLabel(nCnt) : t("reviewBtn")}</button>
            </div>
          </div>
        `;
      }).join("") : `<div class="empty-state">${t("emptyAssets")}</div>`}
    `;

    root.querySelectorAll("[data-flt]").forEach((b) => { b.onclick = () => { ui.filter = b.dataset.flt; render(); }; });
    root.querySelectorAll("[data-all]").forEach((b) => {
      b.onclick = async () => {
        const a = data.assets.find((x) => x.id === b.dataset.all); if (!a) return;
        const validIds = new Set(data.channels.map((c) => c.id));
        const chs = (a.channels || []).filter((id) => validIds.has(id));
        a.pub = assetState(a) === "shipped" ? [] : [...chs];
        await saveData(); render();
      };
    });
    root.querySelectorAll("[data-ach]").forEach((b) => {
      b.onclick = async () => {
        const [aid, cid] = b.dataset.ach.split("::");
        const a = data.assets.find((x) => x.id === aid); if (!a) return;
        const set = new Set(a.pub || []);
        if (set.has(cid)) set.delete(cid); else set.add(cid);
        a.pub = [...set];
        await saveData(); render();
      };
    });
    root.querySelectorAll("[data-open]").forEach((b) => {
      b.onclick = () => { ui.reviewId = b.dataset.open; ui.view = "review"; ui.draftTags = []; ui.draftTime = ""; ui.confirmDeleteId = null; render(); };
    });
  }

  function renderToday(root) {
    const missing = data.channels.filter((c) => c.target > 0 && !chDone(c));
    const banner = missing.length
      ? `<div class="stockout">${t("stockMissing")(missing.length, missing.slice(0, 3).map((m) => esc(m.short)).join(data.lang === "zh" ? "、" : ", "))}</div>`
      : `<div class="stockout ok"><strong>${t("stockOk")}</strong></div>`;

    root.innerHTML = banner + data.channels.map((c) => {
      const cnt = Number(data.dailyCounts[c.id] || 0);
      const done = chDone(c);
      const part = c.target > 1 && cnt > 0 && cnt < c.target;
      const rec = data.assets.find((a) => (a.channels || []).includes(c.id) && !(a.pub || []).includes(c.id));
      return `
        <div class="row">
          <button class="ring ${done ? "ring-done" : (part ? "ring-part" : "")}" data-step-ch="${esc(c.id)}" type="button" style="margin-top:3px;"></button>
          <div class="row-mid row-click" data-step-ch="${esc(c.id)}">
            <div class="row-title ${done ? "muted" : ""}">${esc(c.full)}</div>
            <div class="row-sub">${rec ? `${t("stockRec")}${esc(rec.id)} ${esc(rec.title)}` : t("noStock")}</div>
          </div>
          <div class="row-r">
            <span class="st-tag ${done ? "st-done" : (c.target ? "st-warn" : "st-muted")}">${done ? t("doneTag") : t("targetWord")(c.target, cnt)}</span>
            ${rec ? `<button class="rev-link" data-jump="${esc(rec.id)}" type="button">${t("jumpReview")} ${esc(rec.id)}</button>` : ""}
          </div>
        </div>
      `;
    }).join("") + `
      <div class="today-bar">
        <button class="txt-btn" id="openManageBtn" type="button" style="font-size:11px;">${t("mManage").replace("…", "")}</button>
        <button class="txt-btn" id="newDayBtn" type="button" style="font-size:11px;">${t("newDayBtn")}</button>
      </div>
    `;

    root.querySelectorAll("[data-step-ch]").forEach((el) => {
      el.onclick = async () => {
        const c = chById(el.dataset.stepCh);
        const cur = Number(data.dailyCounts[c.id] || 0);
        const max = c.target > 0 ? c.target : 1;
        data.dailyCounts[c.id] = cur >= max ? 0 : cur + 1;
        await saveData(); render();
      };
    });
    root.querySelectorAll("[data-jump]").forEach((b) => {
      b.onclick = () => { ui.reviewId = b.dataset.jump; ui.view = "review"; render(); };
    });
    document.getElementById("openManageBtn").onclick = () => { ui.view = "manage"; render(); };
    document.getElementById("newDayBtn").onclick = async () => {
      data.dailyCounts = {};
      await saveData(); toast(t("newDayDone")); render();
    };
  }

  function renderSparks(root) {
    root.innerHTML = `
      <div class="inline-add">
        <input id="sparkIn" class="inline-in" type="text" placeholder="${t("sparkPh")}" />
        <button class="txt-btn pri" id="addSparkBtn" type="button">${t("addSpark")}</button>
      </div>
      ${data.sparks.length ? data.sparks.map((s, i) => `
        <div class="row">
          <div class="row-mid">
            <div class="row-title">${esc(s.text)}</div>
            <div class="row-sub">${esc(s.time)}${s.channelId ? ` · ${esc(chById(s.channelId).short)}` : ""}</div>
          </div>
          <div class="row-r" style="flex-direction:row;align-items:center;gap:4px;">
            <button class="rev-link has-fb" data-cp-sp="${i}" type="button">${t("sendSpark")}</button>
            <button class="note-del" data-rm-sp="${i}" type="button">✕</button>
          </div>
        </div>
      `).join("") : `<div class="empty-state">${t("emptySparks")}</div>`}
    `;
    const add = async () => {
      const v = document.getElementById("sparkIn").value.trim(); if (!v) return;
      data.sparks.unshift({ id: "s" + Date.now().toString(36), text: v, time: new Date().toTimeString().slice(0, 5) });
      await saveData(); render();
    };
    document.getElementById("addSparkBtn").onclick = add;
    document.getElementById("sparkIn").onkeydown = (e) => { if (e.key === "Enter") add(); };
    root.querySelectorAll("[data-cp-sp]").forEach((b) => {
      b.onclick = () => copyText(`[Spark Intake] ${data.sparks[Number(b.dataset.cpSp)].text}`, t("copiedSpark"));
    });
    root.querySelectorAll("[data-rm-sp]").forEach((b) => {
      b.onclick = async () => { data.sparks.splice(Number(b.dataset.rmSp), 1); await saveData(); render(); };
    });
  }

  function render() {
    applyChrome();
    renderRibbon();
    renderTabs();
    renderFooter();
    const root = document.getElementById("mainView");
    if (ui.view === "create") return renderCreateSheet(root);
    if (ui.view === "manage") return renderManageSheet(root);
    if (ui.view === "review" && ui.reviewId) {
      const a = data.assets.find((x) => x.id === ui.reviewId);
      if (a) return renderDrawer(root, a);
      ui.view = "main"; ui.reviewId = null;
    }
    if (ui.tab === "assets") renderAssets(root);
    else if (ui.tab === "today") renderToday(root);
    else renderSparks(root);
  }

  function bindGlobal() {
    const pMenu = document.getElementById("presetMenu");
    const mMenu = document.getElementById("moreMenu");
    document.getElementById("presetBtn").onclick = (e) => { e.stopPropagation(); mMenu.hidden = true; pMenu.hidden = !pMenu.hidden; };
    document.getElementById("menuBtn").onclick = (e) => { e.stopPropagation(); pMenu.hidden = true; ui.confirmReset = false; applyChrome(); mMenu.hidden = !mMenu.hidden; };
    document.addEventListener("click", () => { pMenu.hidden = true; mMenu.hidden = true; ui.confirmReset = false; });

    document.getElementById("searchToggleBtn").onclick = () => {
      ui.view = "main"; ui.tab = "assets";
      ui.searchOpen = !ui.searchOpen;
      if (!ui.searchOpen) ui.query = "";
      render();
      if (ui.searchOpen) document.getElementById("searchIn").focus();
    };
    document.getElementById("searchIn").oninput = (e) => { ui.query = e.target.value; renderAssets(document.getElementById("mainView")); };
    document.getElementById("searchClearBtn").onclick = () => { ui.query = ""; ui.searchOpen = false; render(); };

    document.getElementById("addAssetBtn").onclick = () => { ui.view = "create"; ui.createTargets = []; render(); };

    document.getElementById("mManage").onclick = () => { mMenu.hidden = true; ui.view = "manage"; render(); };
    document.getElementById("mTheme").onclick = async () => { data.theme = data.theme === "light" ? "dark" : "light"; await saveData(); render(); };
    document.getElementById("mLang").onclick = async () => {
      // Non-destructive toggle: switch UI language WITHOUT wiping user's custom deliverables/notes!
      data.lang = data.lang === "zh" ? "en" : "zh";
      await saveData(); render();
    };
    document.getElementById("mExport").onclick = () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `launch-desk-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
      URL.revokeObjectURL(url); toast(t("exported"));
    };
    document.getElementById("mImport").onclick = () => document.getElementById("jsonImportIn").click();
    document.getElementById("jsonImportIn").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const parsed = normalize(JSON.parse(await f.text()));
        if (parsed) { data = parsed; ui.view = "main"; await saveData(); render(); toast(t("imported")); }
        else toast(t("badJson"));
      } catch { toast(t("badJson")); }
      e.target.value = "";
    };
    document.getElementById("mReset").onclick = async (e) => {
      e.stopPropagation();
      if (!ui.confirmReset) { ui.confirmReset = true; applyChrome(); return; }
      data = seed(data.presetId, data.lang, data.theme);
      ui.view = "main"; ui.reviewId = null; ui.confirmReset = false; mMenu.hidden = true;
      await saveData(); toast(t("resetDone")); render();
    };

    document.getElementById("copyCheckinBtn").onclick = () => {
      const shipped = data.assets.filter((a) => assetState(a) === "shipped").map((a) => `${a.id} ${a.title}`);
      const partial = data.assets.filter((a) => assetState(a) === "partial").map((a) => `${a.id}(${(a.pub || []).map((id) => chById(id).short).join("/")})`);
      const sched = data.channels.filter((c) => c.target > 0);
      const chDone = sched.filter(chDone).map((c) => c.short);
      const chMiss = sched.filter((c) => !chDone(c)).map((c) => c.short);
      const revs = Object.entries(data.notes).filter(([, arr]) => arr.length).map(([id, arr]) => `${id}(${arr.length})`);
      const lines = [
        `## Launch Desk Check-in (${new Date().toISOString().slice(0, 10)})`,
        `- Shipped: ${shipped.length ? shipped.join("; ") : "none"}`,
        partial.length ? `- Partial: ${partial.join("; ")}` : "",
        `- Daily channels (${chDone.length}/${sched.length}): done [${chDone.join(", ") || "none"}]${chMiss.length ? ` · open [${chMiss.join(", ")}]` : ""}`,
        revs.length ? `- Revisions queued: ${revs.join(", ")}` : "",
        data.sparks.length ? `- Sparks saved: ${data.sparks.length}` : ""
      ].filter(Boolean);
      copyText(lines.join("\n"), t("copiedCheckin"));
    };
  }

  (async function init() {
    await loadData();
    bindGlobal();
    render();
    readHost();
  })();
})();
