(function () {
  "use strict";

  const STORE_KEY = "launch_desk_v1";
  const hasHostStorage = () => Boolean(window.orca && window.orca.host && window.orca.host.storage);
  const detectLang = () => (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  const FORMATS = ["16:9", "9:16", "3:4", "DOC", "REL"];
  const STAGES = ["draft", "review", "revise", "ready"];

  const PRESETS = {
    creator: {
      id: "creator",
      name: { zh: "内容分发", en: "Creator Ops" },
      channels: [
        { id: "short_a", short: { zh: "短A", en: "Short A" }, full: { zh: "主短视频账号", en: "Primary Short Video" }, target: 1 },
        { id: "short_b", short: { zh: "短B", en: "Short B" }, full: { zh: "副号短视频", en: "Secondary Short Video" }, target: 1 },
        { id: "long", short: { zh: "长片", en: "YouTube" }, full: { zh: "横屏长视频", en: "Long-form Video" }, target: 1 },
        { id: "carousel", short: { zh: "图文", en: "Cards" }, full: { zh: "社媒图文卡片", en: "Social Carousel" }, target: 1 },
        { id: "news", short: { zh: "长文", en: "Post" }, full: { zh: "深度长文 / 通讯", en: "Article / Newsletter" }, target: 1 },
        { id: "x", short: { zh: "X", en: "X" }, full: { zh: "X 串推", en: "X Thread" }, target: 0 }
      ],
      tags: {
        zh: ["开头钩子弱", "口播太AI", "节奏太慢", "字幕错位", "画面太糊", "换封面", "合规风险"],
        en: ["Weak hook", "Robotic VO", "Slow pacing", "Caption drift", "Blurry clip", "Swap cover", "Policy risk"]
      },
      assets: [
        {
          id: "A1", format: "16:9", stage: "ready", version: "v2",
          title: { zh: "工作流实操第 1 期（横屏主片）", en: "Workflow Demo Ep.1 (Master Cut)" },
          spec: { zh: "3m50s · 1.2x 纯干声 · 4 尺寸封面就绪", en: "3m50s · 1.2x dry VO · 4 cover ratios ready" },
          caption: {
            zh: "花 3 分钟搭了一套自动化工作流，把重复检索和整理省掉一半。完整步骤都在片里，建议收藏照着配！#AI工作流 #效率工具 #实操教程",
            en: "Built a 3-minute AI workflow that cuts manual research time in half. Full step-by-step walkthrough inside — bookmark for later. #AIWorkflow #Productivity"
          },
          link: "~/Videos/launch/workflow-ep1-final.mp4",
          channels: ["long", "short_a", "short_b", "x"],
          pub: ["long"]
        },
        {
          id: "A2", format: "9:16", stage: "revise", version: "v2",
          title: { zh: "60s 核心功能演示短片", en: "60s Feature Walkthrough" },
          spec: { zh: "竖屏 · 无水印 · 待调字幕停留", en: "Vertical · clean capture · adjust captions" },
          caption: { zh: "", en: "" },
          link: "",
          channels: ["short_a", "short_b", "carousel"],
          pub: []
        },
        {
          id: "A3", format: "DOC", stage: "ready", version: "final",
          title: { zh: "深度复盘长文 + 6 页卡片", en: "Deep-dive Essay + 6-card Pack" },
          spec: { zh: "来源已核验 · 全渠道已发", en: "Sources verified · shipped everywhere" },
          caption: { zh: "", en: "" },
          link: "",
          channels: ["news", "carousel", "x"],
          pub: ["news", "carousel", "x"]
        },
        {
          id: "A4", format: "3:4", stage: "review", version: "v1",
          title: { zh: "数据可视化对比卡组", en: "Data Comparison Visual Pack" },
          spec: { zh: "1080×1350 · 已校对 · 待分发", en: "1080×1350 · proofed · queued to ship" },
          caption: { zh: "", en: "" },
          link: "",
          channels: ["short_b", "carousel", "x"],
          pub: []
        }
      ],
      notes: {
        zh: { A2: [{ time: "00:12", tags: ["字幕错位"], text: "切镜稍快，字幕多停 0.8 秒。" }] },
        en: { A2: [{ time: "00:12", tags: ["Caption drift"], text: "Hold caption 0.8s longer across cut." }] }
      },
      sparks: {
        zh: [{ id: "s1", text: "对比型开头：先放 3 秒前后反差，再拆步骤。", time: "14:20", channelId: "short_a" }],
        en: [{ id: "s1", text: "Hook: 3s before/after contrast before steps.", time: "14:20", channelId: "short_a" }]
      },
      history: [
        { date: "12-18", posted: 3, target: 5 },
        { date: "12-19", posted: 5, target: 5 },
        { date: "12-20", posted: 4, target: 5 },
        { date: "12-21", posted: 5, target: 5 },
        { date: "12-22", posted: 4, target: 5 },
        { date: "12-23", posted: 5, target: 5 }
      ]
    },
    indie: {
      id: "indie",
      name: { zh: "产品发版", en: "Indie Launch" },
      channels: [
        { id: "gh", short: { zh: "GitHub", en: "GH" }, full: { zh: "GitHub Release", en: "GitHub Release" }, target: 1 },
        { id: "ph", short: { zh: "PH", en: "PH" }, full: { zh: "Product Hunt", en: "Product Hunt" }, target: 1 },
        { id: "x", short: { zh: "X", en: "X" }, full: { zh: "X / Build in Public", en: "X / Build in Public" }, target: 1 },
        { id: "disc", short: { zh: "社区", en: "Discord" }, full: { zh: "Discord / 用户群", en: "Discord / Community" }, target: 1 },
        { id: "docs", short: { zh: "日志", en: "Log" }, full: { zh: "官网 / 更新日志", en: "Website / Changelog" }, target: 1 }
      ],
      tags: {
        zh: ["UI 对齐歪", "文案太AI", "缺空态引导", "对比度差", "需补录屏", "链接待核"],
        en: ["UI misaligned", "AI-ish copy", "Missing empty state", "Low contrast", "Needs demo clip", "Check link"]
      },
      assets: [
        {
          id: "L1", format: "16:9", stage: "review", version: "v1",
          title: { zh: "v1.2 发布演示短片（45s）", en: "v1.2 Launch Demo Clip (45s)" },
          spec: { zh: "1080p · 深浅双色 · 待核结尾引导", en: "1080p · dark/light · verify end CTA" },
          caption: { zh: "", en: "" }, link: "",
          channels: ["ph", "x", "disc"], pub: []
        },
        {
          id: "L2", format: "REL", stage: "ready", version: "v1.2",
          title: { zh: "Release Notes 与权限说明", en: "Release Notes & Permissions" },
          spec: { zh: "MIT · 最小沙盒权限", en: "MIT · minimal sandbox permissions" },
          caption: { zh: "", en: "" }, link: "",
          channels: ["gh", "docs", "disc"], pub: ["gh", "docs"]
        },
        {
          id: "L3", format: "3:4", stage: "draft", version: "v1",
          title: { zh: "商店封面与社交分享卡", en: "Store Cover & OG Card Pack" },
          spec: { zh: "1600×1000 · 待发 PH / X", en: "1600×1000 · queued for PH / X" },
          caption: { zh: "", en: "" }, link: "",
          channels: ["ph", "x", "docs"], pub: []
        }
      ],
      notes: { zh: {}, en: {} },
      sparks: {
        zh: [{ id: "s2", text: "首评模板：直接对比旧流程省下的步骤，不吹大词。", time: "10:05", channelId: "ph" }],
        en: [{ id: "s2", text: "First comment: show exact steps saved, skip buzzwords.", time: "10:05", channelId: "ph" }]
      },
      history: []
    },
    blank: {
      id: "blank",
      name: { zh: "空白工作台", en: "Blank Slate" },
      channels: [
        { id: "main", short: { zh: "主号", en: "Main" }, full: { zh: "主发布渠道", en: "Primary Channel" }, target: 1 },
        { id: "alt", short: { zh: "副号", en: "Alt" }, full: { zh: "同步渠道", en: "Secondary Channel" }, target: 1 }
      ],
      tags: { zh: ["开头太弱", "细节待修", "换封面"], en: ["Weak hook", "Needs polish", "Swap cover"] },
      assets: [], notes: { zh: {}, en: {} }, sparks: { zh: [], en: [] }, history: []
    }
  };

  const I18N = {
    zh: {
      tabAssets: "成品", tabToday: "今日", tabSparks: "灵感",
      fltAll: "全部", fltPending: "待发", fltPartial: "半发", fltShipped: "已全发", fltReview: "待改",
      searchPh: "搜索成品、规格、文案、批注…",
      deckShipped: "已全发", deckOpen: "快断粮", deckEdits: "待改批注",
      reviewBtn: "审片", back: "← 返回", backMatrix: "← 返回成品",
      stageLbl: { draft: "草稿", review: "待审", revise: "返修中", ready: "可发" },
      newTitle: "新建成品", modeSingle: "单条新建", modeBulk: "批量粘贴导入",
      fieldTitle: "成品标题", titlePh: "例如：第 2 期功能演示短片",
      fieldSpec: "规格 / 备注（可选）", specPh: "例如：16:9 · 2分30秒 · 纯干声",
      fieldFmt: "画幅 / 形态", fieldTargets: "目标分发渠道",
      bulkHint: "每行一条（支持直接粘贴 AI 生成的清单，可写「| 规格」自动拆分）：",
      bulkPh: "- 16:9 工具对比实测 | 3分20秒 · 无BGM\n- 9:16 爆款拆解短片 | 45秒 · 待审字幕\n- 3:4 避坑图卡组 | 6页",
      bulkImportBtn: "解析并批量入库", bulkEmpty: "先粘贴至少一条成品内容",
      bulkAdded: (n) => `已批量入库 ${n} 条成品`,
      aiSyncBtn: "复制 AI 同步口令", aiSyncCopied: "已复制 AI 口令，发给你的 Bot 即可",
      aiSyncText: "以后每次帮我做完一条成品，请顺手按下面格式输出一行，方便我直接粘贴进 Launch Desk 批量入库：\n- [16:9/9:16/3:4/DOC/REL] 成品标题 | 时长与规格说明",
      saveBtn: "保存成品", cancelBtn: "取消", needTitle: "请先填写成品标题",
      kitLbl: "20 秒发布包（文案 & 路径）", captionPh: "暂存标题、正文与 #Tag，发布时一键复制…",
      copyCaption: "复制文案", copiedCaption: "已复制发布文案与 Tag",
      linkPh: "本地文件路径 / Canva 草稿 / 云盘链接…", copyLink: "复制路径", copiedLink: "已复制路径 / 链接",
      channelsLbl: "目标渠道与发布状态", reviewLbl: "本地视频 / 图片审片",
      dropHint: "拖入或点击本地 .mp4 / .webm / 图片（不上传 · 1x–2x）",
      pinTime: "打点", replace: "换文件", tagsLbl: "一键诊断标签", addTag: "+ 新标签",
      tagPh: "输入新标签，回车添加", notePh: "写具体修改意见…", addNote: "+ 加入返修",
      copyBrief: "复制返修工单", delAsset: "删除成品", confirmDel: "确认删除？",
      streakTitle: (tot, days) => `近 7 天已发 <strong>${tot}</strong> 条 · 连续 <strong>${days}</strong> 天`,
      weeklyBtn: "复制周报", copiedWeekly: "已复制近 7 天发布周报",
      stockMissing: (n, names) => `⚠ <strong>${n}</strong> 个渠道存粮偏紧或断粮：${names}。`,
      stockOk: "所有必发渠道存粮充足，今日进度稳！",
      stockRec: "推荐补粮：", noStock: "暂无待发库存", jumpReview: "审",
      rwDay: (d) => d === 0 ? "断粮" : `余${d}天`, rwAdhoc: "按需",
      newDayBtn: "归档并开启新一天", newDayDone: "已归档今日战绩并清零打卡",
      sparkPh: "随手记一条灵感 / 对标链接，回车入池…", addSpark: "+ 入池", sendSpark: "复制投喂",
      checkinBtn: "复制打卡", copiedCheckin: "已复制通用打卡汇总",
      copiedBrief: "已复制返修工单", copiedSpark: "已复制灵感投喂",
      idle: "本地已保存",
      mManage: "管理渠道与标签…", mThemeLight: "浅色暖纸模式", mThemeDark: "深色演播室模式",
      mLang: "Switch to English", mExport: "导出 JSON 备份", mImport: "导入 JSON 备份", mReset: "恢复预设示例",
      manageTitle: "渠道、标签与预设",
      mgrChannels: "渠道（简称 / 全称 / 日更目标，0=按需）",
      addChannelBtn: "+ 添加渠道", chShortPh: "简称", chFullPh: "渠道全称",
      mgrTags: "诊断标签（点 × 删除）", mgrPresets: "切换预设（替换示例数据）",
      lgShip: "已发", lgQ: "待发", lgOff: "未投",
      emptyAssets: "暂无匹配成品。点右上角 + 新建或批量粘贴。", emptySparks: "暂无灵感。随手记钩子或链接。",
      placeholderNote: "锁定 ", addedNote: "已加入返修清单", pickTagFirst: "先点标签或写一句意见",
      exported: "已导出备份", imported: "已恢复备份", badJson: "文件格式错误",
      resetConfirmAgain: "再点一次确认重置", resetDone: "已恢复预设", doneTag: "已达成"
    },
    en: {
      tabAssets: "Matrix", tabToday: "Today", tabSparks: "Sparks",
      fltAll: "All", fltPending: "Todo", fltPartial: "Partial", fltShipped: "Live", fltReview: "Edits",
      searchPh: "Filter titles, specs, captions, notes…",
      deckShipped: "shipped", deckOpen: "low stock", deckEdits: "edits",
      reviewBtn: "Review", back: "← Back", backMatrix: "← Matrix",
      stageLbl: { draft: "Draft", review: "Review", revise: "Revise", ready: "Ready" },
      newTitle: "Add deliverables", modeSingle: "Single", modeBulk: "Bulk paste",
      fieldTitle: "Title", titlePh: "e.g. v1.2 walkthrough clip",
      fieldSpec: "Format / spec (optional)", specPh: "e.g. 16:9 · 2m30s · dry VO",
      fieldFmt: "Media format", fieldTargets: "Target channels",
      bulkHint: "One per line (paste any list from your agent; use | for spec):",
      bulkPh: "- 16:9 Tool comparison | 3m20s · dry VO\n- 9:16 Quick teardown | 45s · check captions\n- 3:4 Checklist cards | 6 slides",
      bulkImportBtn: "Parse & add all", bulkEmpty: "Paste at least one line first",
      bulkAdded: (n) => `Added ${n} deliverable(s)`,
      aiSyncBtn: "Copy AI sync prompt", aiSyncCopied: "Prompt copied — share it with your bot",
      aiSyncText: "Whenever you finish a deliverable for me, please append one line formatted for Launch Desk bulk paste:\n- [16:9/9:16/3:4/DOC/REL] Title | length & spec notes",
      saveBtn: "Save asset", cancelBtn: "Cancel", needTitle: "Enter a title first",
      kitLbl: "Ready-to-post kit (copy & path)", captionPh: "Stage your title, caption & hashtags for 20s posting…",
      copyCaption: "Copy caption", copiedCaption: "Caption copied",
      linkPh: "Local file path / Canva / Drive URL…", copyLink: "Copy path", copiedLink: "Path / URL copied",
      channelsLbl: "Target channels & status", reviewLbl: "Local video / image review",
      dropHint: "Drop local .mp4 / .webm / image (zero uploads · 1x–2x)",
      pinTime: "Pin", replace: "Swap", tagsLbl: "One-tap diagnostic tags", addTag: "+ Tag",
      tagPh: "New tag, press Enter", notePh: "Write specific edit note…", addNote: "+ Queue edit",
      copyBrief: "Copy edit brief", delAsset: "Delete", confirmDel: "Confirm?",
      streakTitle: (tot, days) => `Last 7 days: <strong>${tot}</strong> posted · <strong>${days}d</strong> streak`,
      weeklyBtn: "Weekly report", copiedWeekly: "7-day report copied",
      stockMissing: (n, names) => `⚠ <strong>${n}</strong> channel(s) running low (<2d stock): ${names}.`,
      stockOk: "Every daily channel has healthy stock.",
      stockRec: "Next up: ", noStock: "No unpublished stock left", jumpReview: "Open",
      rwDay: (d) => d === 0 ? "0d left" : `${d}d left`, rwAdhoc: "Ad-hoc",
      newDayBtn: "Archive & new day", newDayDone: "Saved today & started fresh",
      sparkPh: "Capture a hook, link, or launch spark…", addSpark: "+ Save", sendSpark: "Copy brief",
      checkinBtn: "Copy check-in", copiedCheckin: "Check-in copied",
      copiedBrief: "Revision brief copied", copiedSpark: "Spark brief copied",
      idle: "Saved locally",
      mManage: "Manage channels & tags…", mThemeLight: "Warm paper light", mThemeDark: "Matte studio dark",
      mLang: "切换中文", mExport: "Export JSON", mImport: "Import JSON", mReset: "Reset sample",
      manageTitle: "Channels, tags & presets",
      mgrChannels: "Channels (short / full name / daily target, 0=ad-hoc)",
      addChannelBtn: "+ Add channel", chShortPh: "Short", chFullPh: "Channel name",
      mgrTags: "Diagnostic tags (× to remove)", mgrPresets: "Load preset (replaces sample data)",
      lgShip: "Live", lgQ: "Queued", lgOff: "Off",
      emptyAssets: "No matching items. Press + to add or bulk paste.", emptySparks: "No sparks saved yet.",
      placeholderNote: "Pin ", addedNote: "Added to queue", pickTagFirst: "Pick a tag or write a note",
      exported: "Backup exported", imported: "Backup restored", badJson: "Invalid JSON",
      resetConfirmAgain: "Click again to reset", resetDone: "Sample restored", doneTag: "Done"
    }
  };

  function inferFormat(a) {
    if (a.format && FORMATS.includes(a.format)) return a.format;
    const s = `${a.title || ""} ${a.spec || ""}`.toLowerCase();
    if (s.includes("9:16") || s.includes("vertical") || s.includes("竖")) return "9:16";
    if (s.includes("3:4") || s.includes("carousel") || s.includes("card") || s.includes("卡") || s.includes("slide")) return "3:4";
    if (s.includes("rel") || s.includes("release") || s.includes("changelog") || s.includes("权限")) return "REL";
    if (s.includes("doc") || s.includes("essay") || s.includes("article") || s.includes("长文") || s.includes("newsletter")) return "DOC";
    return "16:9";
  }

  function mediaFrameHtml(a, state) {
    const fmt = inferFormat(a);
    const cls = state === "shipped" ? "is-shipped" : (state === "partial" ? "is-partial" : "");
    let inner = "", fcls = "f-16x9";
    if (fmt === "16:9") { fcls = "f-16x9"; inner = `<span class="mf-tri"></span>`; }
    else if (fmt === "9:16") { fcls = "f-9x16"; inner = `<span class="mf-tri"></span>`; }
    else if (fmt === "3:4") { fcls = "f-3x4"; inner = `<span class="mf-line short" style="width:55%;"></span>`; }
    else if (fmt === "DOC") { fcls = "f-doc"; inner = `<span class="mf-line"></span><span class="mf-line"></span><span class="mf-line short"></span>`; }
    else { fcls = "f-rel"; inner = `<span class="mf-rel-txt">REL</span>`; }
    return `<button class="mframe-wrap" data-open="${esc(a.id)}" type="button" title="${esc(fmt)}"><span class="mframe ${fcls} ${cls}">${inner}</span><span class="mf-lbl">${esc(fmt)}</span></button>`;
  }

  function seed(presetId = "creator", lang = detectLang(), theme = "dark") {
    const p = PRESETS[presetId] || PRESETS.creator;
    return {
      presetId: p.id, lang, theme, layout: "list",
      channels: p.channels.map((c) => ({ id: c.id, short: c.short[lang], full: c.full[lang], target: c.target })),
      tags: [...p.tags[lang]],
      assets: p.assets.map((a) => ({
        id: a.id, format: a.format, stage: a.stage || "draft", version: a.version || "v1",
        title: a.title[lang], spec: a.spec[lang],
        caption: (a.caption && a.caption[lang]) || "", link: a.link || "",
        channels: [...a.channels], pub: [...a.pub]
      })),
      dailyCounts: {},
      history: (p.history || []).map((h) => ({ ...h })),
      notes: JSON.parse(JSON.stringify(p.notes[lang] || {})),
      sparks: (p.sparks[lang] || []).map((s) => ({ ...s })),
      nextSeq: p.assets.length + 1
    };
  }

  let data = seed("creator", detectLang(), "dark");
  let ui = {
    tab: "assets", view: "main", filter: "all", createMode: "single",
    searchOpen: false, query: "", reviewId: null,
    mediaUrl: null, mediaName: "", mediaIsImage: false, mediaDuration: 0,
    speed: 1, currentTime: 0, draftTags: [], draftTime: "",
    addingTag: false, confirmDeleteId: null, confirmReset: false,
    createTargets: [], createFmt: "16:9", workspace: null, agents: []
  };

  const t = (k) => (I18N[data.lang] || I18N.en)[k];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const noteLabel = (n) => data.lang === "zh" ? `${n} 批注` : `${n} ${n === 1 ? "note" : "notes"}`;
  const fmtTime = (sec) => (!isFinite(sec) || sec < 0) ? "00:00" : `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  const parseTime = (str) => { const [m, s] = String(str || "0:0").split(":").map(Number); return (m || 0) * 60 + (s || 0); };
  const chById = (id) => data.channels.find((c) => c.id === id) || { id, short: id, full: id, target: 0 };

  function normalize(v) {
    if (!v || typeof v !== "object" || !Array.isArray(v.assets) || !Array.isArray(v.channels)) return null;
    return {
      presetId: PRESETS[v.presetId] ? v.presetId : "creator",
      lang: v.lang === "zh" || v.lang === "en" ? v.lang : detectLang(),
      theme: v.theme === "light" ? "light" : "dark",
      layout: v.layout === "grid" ? "grid" : "list",
      channels: v.channels,
      tags: Array.isArray(v.tags) ? v.tags : [],
      assets: v.assets.map((a) => ({
        ...a,
        format: inferFormat(a),
        stage: STAGES.includes(a.stage) ? a.stage : "review",
        version: a.version || "v1",
        caption: typeof a.caption === "string" ? a.caption : "",
        link: typeof a.link === "string" ? a.link : ""
      })),
      dailyCounts: v.dailyCounts && typeof v.dailyCounts === "object" ? v.dailyCounts : {},
      history: Array.isArray(v.history) ? v.history : [],
      notes: v.notes && typeof v.notes === "object" ? v.notes : {},
      sparks: Array.isArray(v.sparks) ? v.sparks : [],
      nextSeq: Number.isFinite(v.nextSeq) ? v.nextSeq : v.assets.length + 1
    };
  }

  async function loadData() {
    try { if (hasHostStorage()) { const v = normalize(await window.orca.host.storage.get(STORE_KEY)); if (v) { data = v; return; } } } catch {}
    try { const raw = localStorage.getItem(STORE_KEY); if (raw) { const v = normalize(JSON.parse(raw)); if (v) data = v; } } catch {}
  }

  async function saveData() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
    try { if (hasHostStorage()) await window.orca.host.storage.set(STORE_KEY, data); } catch {}
  }

  async function readHost() {
    if (!window.orca || !window.orca.host) return;
    try { if (window.orca.host.workspace?.readContext) ui.workspace = await window.orca.host.workspace.readContext(); } catch {}
    try { if (window.orca.host.agents?.list) { const list = await window.orca.host.agents.list(); ui.agents = Array.isArray(list) ? list : (list?.agents || []); } } catch {}
    renderFooter();
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg); }
    catch {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch {} ta.remove();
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

  function chRunwayDays(c) {
    if (!c.target || c.target <= 0) return null;
    const stock = data.assets.filter((a) => (a.channels || []).includes(c.id) && !(a.pub || []).includes(c.id)).length;
    return Math.floor(stock / c.target);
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
        <span>${pr.name[data.lang]}</span><span style="font-size:10px;opacity:0.6;">${pr.id === data.presetId ? "✓" : ""}</span>
      </button>
    `).join("") + `<div class="pop-sep"></div><button class="pop-item" id="pmOpenManage" type="button">${t("mManage")}</button>`;

    document.querySelectorAll("[data-sw-preset]").forEach((b) => {
      b.onclick = async () => {
        data = seed(b.dataset.swPreset, data.lang, data.theme);
        ui.view = "main"; ui.reviewId = null; ui.draftTags = []; ui.draftTime = ""; ui.confirmReset = false;
        document.getElementById("presetMenu").hidden = true; await saveData(); render();
      };
    });
    document.getElementById("pmOpenManage").onclick = () => { document.getElementById("presetMenu").hidden = true; ui.view = "manage"; render(); };
  }

  function renderDeck() {
    const total = data.assets.length;
    const states = data.assets.map(assetState);
    const shipped = states.filter((s) => s === "shipped").length;
    const edits = Object.values(data.notes).reduce((acc, arr) => acc + (arr ? arr.length : 0), 0);
    const lowStock = data.channels.filter((c) => c.target > 0 && chRunwayDays(c) < 2).length;
    const pad2 = (n) => String(n).padStart(2, "0");

    const strip = total
      ? `<div class="led-strip" style="grid-template-columns:repeat(${total}, 1fr);">${states.map((s) => `<span class="led-seg ${s}"></span>`).join("")}</div>`
      : `<div class="led-strip" style="grid-template-columns:1fr;"><span class="led-seg"></span></div>`;

    document.getElementById("deck").innerHTML = `
      <div class="deck-top">
        <div class="deck-hero">
          <div class="deck-num">${pad2(shipped)}<span>/${pad2(total)}</span></div>
          <div class="deck-cap">${t("deckShipped")}</div>
        </div>
        <div class="deck-stats">
          <div class="dstat">
            <div class="dstat-v ${lowStock ? "red" : "ok"}">${pad2(lowStock)}</div>
            <div class="dstat-k">${t("deckOpen")}</div>
          </div>
          <div class="dstat">
            <div class="dstat-v ${edits ? "acc" : ""}">${pad2(edits)}</div>
            <div class="dstat-k">${t("deckEdits")}</div>
          </div>
        </div>
      </div>
      ${strip}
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
    tabsEl.innerHTML = `
      <div class="tabs-l">
        ${defs.map(([k, lbl, cnt]) => `<button class="tab ${ui.tab === k ? "active" : ""}" data-tab="${k}" type="button">${lbl}<span class="tab-cnt">${cnt}</span></button>`).join("")}
      </div>
      ${ui.tab === "assets" ? `
        <div class="vswitch" title="List / Matrix">
          <button class="vs-btn ${data.layout === "list" ? "on" : ""}" data-lay="list" type="button" aria-label="List view">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="2.5" width="14" height="2" rx="0.8"/><rect x="1" y="7" width="14" height="2" rx="0.8"/><rect x="1" y="11.5" width="14" height="2" rx="0.8"/></svg>
          </button>
          <button class="vs-btn ${data.layout === "grid" ? "on" : ""}" data-lay="grid" type="button" aria-label="Matrix grid view">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><rect x="1.5" y="1.5" width="5" height="5" rx="1"/><rect x="9.5" y="1.5" width="5" height="5" rx="1"/><rect x="1.5" y="9.5" width="5" height="5" rx="1"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/></svg>
          </button>
        </div>
      ` : ""}
    `;
    tabsEl.querySelectorAll("[data-tab]").forEach((b) => { b.onclick = () => { ui.tab = b.dataset.tab; ui.view = "main"; render(); }; });
    tabsEl.querySelectorAll("[data-lay]").forEach((b) => { b.onclick = async () => { data.layout = b.dataset.lay; await saveData(); render(); }; });
  }

  function renderFooter() {
    const el = document.getElementById("footStatus");
    const active = ui.agents.filter((a) => a.state === "working" || a.state === "waiting" || a.state === "blocked");
    if (active.length) {
      el.innerHTML = `<span class="dot d-accent"></span><span>${esc(active[0].title || active[0].agent || "Agent")} · ${esc(active[0].state)}</span>`;
    } else if (ui.workspace?.displayName) {
      el.innerHTML = `<span class="dot d-done"></span><span>${esc(ui.workspace.displayName)}</span>`;
    } else {
      el.innerHTML = `<span class="dot d-todo"></span><span>${t("idle")} · v1.2</span>`;
    }
  }

  function loadMediaFile(file) {
    if (!file) return;
    if (ui.mediaUrl) URL.revokeObjectURL(ui.mediaUrl);
    ui.mediaUrl = URL.createObjectURL(file); ui.mediaName = file.name;
    ui.mediaIsImage = file.type.startsWith("image/"); ui.mediaDuration = 0; ui.currentTime = 0;
    render();
  }

  function parseBulkLines(raw) {
    const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const out = [];
    for (const line of lines) {
      const cleaned = line.replace(/^([-*•]|\d+[.)、])\s*/, "").trim();
      if (!cleaned) continue;
      let fmt = null;
      let rest = cleaned;
      const fm = cleaned.match(/^\[?(16:9|9:16|3:4|DOC|REL)\]?\s+(.+)$/i);
      if (fm) { fmt = fm[1].toUpperCase(); rest = fm[2].trim(); }
      const parts = rest.split(/\s*[|｜]\s*/);
      const title = (parts[0] || "").trim();
      const spec = (parts.slice(1).join(" · ") || "").trim();
      if (!title) continue;
      out.push({ title, spec, format: fmt || inferFormat({ title, spec }) });
    }
    return out;
  }

  function renderCreateSheet(root) {
    if (!ui.createTargets.length) ui.createTargets = data.channels.slice(0, Math.min(3, data.channels.length)).map((c) => c.id);
    root.innerHTML = `
      <div class="sheet">
        <div class="back-bar">
          <button class="back-btn" id="cancelCreateBtn" type="button">${t("back")}</button>
          <span style="font-size:11px;color:var(--fg-3);">${t("newTitle")}</span>
        </div>
        <div class="mode-switch">
          <button class="ms-btn ${ui.createMode === "single" ? "on" : ""}" data-cmode="single" type="button">${t("modeSingle")}</button>
          <button class="ms-btn ${ui.createMode === "bulk" ? "on" : ""}" data-cmode="bulk" type="button">${t("modeBulk")}</button>
        </div>

        ${ui.createMode === "single" ? `
          <label class="field-lbl">${t("fieldFmt")}</label>
          <div class="ch-row" style="margin-top:0;">
            ${FORMATS.map((fmt) => `<button class="ch-chip ${ui.createFmt === fmt ? "target-on" : ""}" data-cfmt="${fmt}" type="button">${fmt}</button>`).join("")}
          </div>
          <label class="field-lbl">${t("fieldTitle")}</label>
          <input class="field-in" id="newTitleIn" type="text" placeholder="${t("titlePh")}" autofocus />
          <label class="field-lbl">${t("fieldSpec")}</label>
          <input class="field-in" id="newSpecIn" type="text" placeholder="${t("specPh")}" />
        ` : `
          <div class="sec-lbl" style="margin-top:6px;">
            <span>${t("bulkHint")}</span>
          </div>
          <textarea class="field-in" id="bulkIn" placeholder="${t("bulkPh")}"></textarea>
          <div style="margin-top:7px;">
            <button class="txt-btn" id="copyAiPromptBtn" type="button" style="font-size:10.5px;">${t("aiSyncBtn")}</button>
          </div>
        `}

        <label class="field-lbl">${t("fieldTargets")}</label>
        <div class="ch-row" style="margin-top:0;margin-bottom:14px;">
          ${data.channels.map((c) => {
            const on = ui.createTargets.includes(c.id);
            return `<button class="ch-chip ${on ? "target-on" : ""}" data-ct="${esc(c.id)}" type="button">${on ? "✓ " : ""}${esc(c.full)}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button class="txt-btn" id="cancelCreateBtn2" type="button">${t("cancelBtn")}</button>
          <button class="txt-btn pri" id="saveCreateBtn" type="button">${ui.createMode === "single" ? t("saveBtn") : t("bulkImportBtn")}</button>
        </div>
      </div>
    `;
    const close = () => { ui.view = "main"; ui.createTargets = []; render(); };
    document.getElementById("cancelCreateBtn").onclick = close;
    document.getElementById("cancelCreateBtn2").onclick = close;
    root.querySelectorAll("[data-cmode]").forEach((b) => { b.onclick = () => { ui.createMode = b.dataset.cmode; renderCreateSheet(root); }; });
    const cpAi = document.getElementById("copyAiPromptBtn");
    if (cpAi) cpAi.onclick = () => copyText(t("aiSyncText"), t("aiSyncCopied"));

    const preserve = (fn) => {
      const curT = document.getElementById("newTitleIn")?.value || "";
      const curS = document.getElementById("newSpecIn")?.value || "";
      const curB = document.getElementById("bulkIn")?.value || "";
      fn(); renderCreateSheet(root);
      if (document.getElementById("newTitleIn")) document.getElementById("newTitleIn").value = curT;
      if (document.getElementById("newSpecIn")) document.getElementById("newSpecIn").value = curS;
      if (document.getElementById("bulkIn")) document.getElementById("bulkIn").value = curB;
    };
    root.querySelectorAll("[data-cfmt]").forEach((b) => { b.onclick = () => preserve(() => { ui.createFmt = b.dataset.cfmt; }); });
    root.querySelectorAll("[data-ct]").forEach((b) => {
      b.onclick = () => preserve(() => {
        const cid = b.dataset.ct;
        ui.createTargets = ui.createTargets.includes(cid) ? ui.createTargets.filter((x) => x !== cid) : [...ui.createTargets, cid];
      });
    });

    const save = async () => {
      const prefix = data.presetId === "indie" ? "L" : "A";
      if (ui.createMode === "single") {
        const title = document.getElementById("newTitleIn").value.trim();
        if (!title) { toast(t("needTitle")); document.getElementById("newTitleIn").focus(); return; }
        const spec = document.getElementById("newSpecIn").value.trim();
        data.assets.unshift({ id: prefix + (data.nextSeq++), format: ui.createFmt, stage: "draft", version: "v1", title, spec, caption: "", link: "", channels: [...ui.createTargets], pub: [] });
      } else {
        const parsed = parseBulkLines(document.getElementById("bulkIn").value);
        if (!parsed.length) { toast(t("bulkEmpty")); return; }
        for (const item of parsed.reverse()) {
          data.assets.unshift({ id: prefix + (data.nextSeq++), format: item.format, stage: "draft", version: "v1", title: item.title, spec: item.spec, caption: "", link: "", channels: [...ui.createTargets], pub: [] });
        }
        toast(t("bulkAdded")(parsed.length));
      }
      ui.createTargets = []; ui.tab = "assets"; ui.view = "main"; ui.filter = "all";
      await saveData(); render();
    };
    document.getElementById("saveCreateBtn").onclick = save;
    const nt = document.getElementById("newTitleIn");
    if (nt) nt.onkeydown = (e) => { if (e.key === "Enter") save(); if (e.key === "Escape") close(); };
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
              <button class="note-del" data-ch-del="${idx}" type="button">✕</button>
            </div>
          `).join("")}
        </div>
        <div style="margin-top:8px;"><button class="txt-btn" id="mgrAddChBtn" type="button">${t("addChannelBtn")}</button></div>
        <div class="sec-lbl" style="margin-top:16px;"><span>${t("mgrTags")}</span></div>
        <div class="tags-wrap">
          ${data.tags.map((tg, i) => `<span class="qtag" style="cursor:default;"><span>${esc(tg)}</span><span class="qtag-x" data-mgr-del-tag="${i}" style="cursor:pointer;">×</span></span>`).join("")}
        </div>
        <div class="mini-inline">
          <input class="field-in" id="mgrTagIn" type="text" placeholder="${t("tagPh")}" />
          <button class="txt-btn pri" id="mgrTagAddBtn" type="button">${t("addTag")}</button>
        </div>
        <div class="sec-lbl" style="margin-top:16px;"><span>${t("mgrPresets")}</span></div>
        <div class="tags-wrap">
          ${Object.values(PRESETS).map((pr) => `<button class="txt-btn ${pr.id === data.presetId ? "pri" : ""}" data-mgr-preset="${pr.id}" type="button">${pr.name[data.lang]}</button>`).join("")}
        </div>
      </div>
    `;
    document.getElementById("backMgrBtn").onclick = () => { ui.view = "main"; render(); };
    root.querySelectorAll("[data-ch-short]").forEach((el) => { el.onchange = async () => { data.channels[Number(el.dataset.chShort)].short = el.value.trim() || "CH"; await saveData(); }; });
    root.querySelectorAll("[data-ch-full]").forEach((el) => { el.onchange = async () => { data.channels[Number(el.dataset.chFull)].full = el.value.trim() || "Channel"; await saveData(); }; });
    root.querySelectorAll("[data-ch-tgt]").forEach((el) => { el.onchange = async () => { data.channels[Number(el.dataset.chTgt)].target = Math.max(0, Math.min(9, parseInt(el.value, 10) || 0)); await saveData(); renderDeck(); }; });
    root.querySelectorAll("[data-ch-del]").forEach((el) => {
      el.onclick = async () => {
        const removed = data.channels.splice(Number(el.dataset.chDel), 1)[0];
        if (removed) {
          delete data.dailyCounts[removed.id];
          data.assets.forEach((a) => { a.channels = (a.channels || []).filter((id) => id !== removed.id); a.pub = (a.pub || []).filter((id) => id !== removed.id); });
        }
        await saveData(); render();
      };
    });
    document.getElementById("mgrAddChBtn").onclick = async () => {
      data.channels.push({ id: "c" + Date.now().toString(36), short: data.lang === "zh" ? "新" : "New", full: data.lang === "zh" ? "新发布渠道" : "New Channel", target: 1 });
      await saveData(); render();
    };
    const addTag = async () => {
      const val = document.getElementById("mgrTagIn").value.trim();
      if (!val || data.tags.includes(val)) return;
      data.tags.push(val); await saveData(); render();
    };
    document.getElementById("mgrTagAddBtn").onclick = addTag;
    document.getElementById("mgrTagIn").onkeydown = (e) => { if (e.key === "Enter") addTag(); };
    root.querySelectorAll("[data-mgr-del-tag]").forEach((el) => { el.onclick = async () => { data.tags.splice(Number(el.dataset.mgrDelTag), 1); await saveData(); render(); }; });
    root.querySelectorAll("[data-mgr-preset]").forEach((el) => { el.onclick = async () => { data = seed(el.dataset.mgrPreset, data.lang, data.theme); ui.view = "main"; await saveData(); render(); }; });
  }

  function renderDrawer(root, a) {
    const notes = data.notes[a.id] || [];
    const pub = a.pub || [];
    const validIds = new Set(data.channels.map((c) => c.id));
    const targetChs = (a.channels || []).filter((id) => validIds.has(id));
    const cueSpan = ui.mediaDuration > 0 ? ui.mediaDuration : 60;
    const pinnedCues = notes.filter((n) => n.time);
    const stLbl = t("stageLbl");

    root.innerHTML = `
      <div class="detail">
        <div class="back-bar">
          <button class="back-btn" id="backBtn" type="button">${t("backMatrix")}</button>
          <span class="asset-code">${esc(a.id)} · ${esc(inferFormat(a))}</span>
        </div>
        <input class="detail-title" id="dTitle" value="${esc(a.title)}" />
        <input class="detail-spec" id="dSpec" value="${esc(a.spec || "")}" placeholder="${t("specPh")}" />
        <div class="meta-row">
          <button class="stage-pill s-${esc(a.stage || "draft")}" id="stageBtn" type="button">${esc(stLbl[a.stage || "draft"])} ↻</button>
          <input class="ver-in" id="verIn" value="${esc(a.version || "v1")}" title="Version" />
        </div>

        <div class="sec-lbl"><span>${t("kitLbl")}</span></div>
        <div class="kit-box">
          <textarea class="field-in" id="dCaption" style="min-height:54px;" placeholder="${t("captionPh")}">${esc(a.caption || "")}</textarea>
          <div class="kit-row">
            <input class="field-in" id="dLink" value="${esc(a.link || "")}" placeholder="${t("linkPh")}" />
            <button class="txt-btn" id="cpLinkBtn" type="button">${t("copyLink")}</button>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button class="txt-btn pri" id="cpCapBtn" type="button">${t("copyCaption")}</button>
          </div>
        </div>

        <div class="sec-lbl"><span>${t("channelsLbl")}</span><span style="font-family:var(--mono);font-size:10px;">${pub.filter((id) => targetChs.includes(id)).length}/${targetChs.length}</span></div>
        <div class="ch-row" style="margin-top:0;margin-bottom:8px;">
          ${data.channels.map((c) => {
            const on = pub.includes(c.id);
            return `<button class="ch-chip ${on ? "pub" : ""}" data-dch="${esc(c.id)}" type="button">${on ? "✓ " : ""}${esc(c.full)}</button>`;
          }).join("")}
        </div>

        <div class="sec-lbl"><span>${t("reviewLbl")}</span><span class="tc-readout" id="tcLive">${esc(ui.draftTime || fmtTime(ui.currentTime))}</span></div>
        <div class="console-bezel">
          ${ui.mediaUrl ? `
            <div class="vid-box">
              ${ui.mediaIsImage ? `<img src="${ui.mediaUrl}" alt="" />` : `<video id="revVid" src="${ui.mediaUrl}" controls playsinline></video>`}
              <div class="tc-bar">
                <span style="font-family:var(--mono);font-size:9.5px;color:var(--fg-3);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ui.mediaName)}</span>
                <div class="spd-grp">
                  ${ui.mediaIsImage ? "" : [1, 1.25, 1.5, 2].map((s) => `<button class="spd ${ui.speed === s ? "active" : ""}" data-spd="${s}" type="button">${s}x</button>`).join("")}
                  ${ui.mediaIsImage ? "" : `<button class="txt-btn" id="pinBtn" type="button" style="padding:2px 7px;font-size:10px;">${t("pinTime")}</button>`}
                  <button class="txt-btn" id="chgBtn" type="button" style="padding:2px 7px;font-size:10px;">${t("replace")}</button>
                </div>
              </div>
            </div>
          ` : `<div class="dropzone" id="dz">${t("dropHint")}</div>`}
          ${pinnedCues.length ? `
            <div class="cue-rail">
              <div class="cue-track">
                ${pinnedCues.map((n) => {
                  const pct = Math.max(4, Math.min(96, (parseTime(n.time) / cueSpan) * 100));
                  return `<button class="cue-pin" data-seek="${esc(n.time)}" style="left:${pct}%;" title="[${esc(n.time)}] ${esc(n.text || "")}" type="button"></button>`;
                }).join("")}
              </div>
            </div>
          ` : ""}
        </div>
        <input type="file" id="mediaIn" accept="video/*,image/*" hidden />

        <div class="sec-lbl"><span>${t("tagsLbl")}</span></div>
        <div class="tags-wrap">
          ${data.tags.map((tg, i) => `<button class="qtag ${ui.draftTags.includes(tg) ? "on" : ""}" data-qt="${esc(tg)}" type="button"><span>${esc(tg)}</span><span class="qtag-x" data-rm-tg="${i}">×</span></button>`).join("")}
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
          <span style="font-family:var(--mono);font-size:10px;color:var(--accent);">${ui.draftTime ? t("placeholderNote") + ui.draftTime : ""}</span>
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
          <button class="txt-btn ${ui.confirmDeleteId === a.id ? "danger-btn" : "ghost-del"}" id="delAssetBtn" type="button">${ui.confirmDeleteId === a.id ? t("confirmDel") : t("delAsset")}</button>
          <button class="txt-btn pri" id="copyBriefBtn" type="button">${t("copyBrief")}</button>
        </div>
      </div>
    `;

    document.getElementById("backBtn").onclick = () => { ui.view = "main"; ui.reviewId = null; ui.confirmDeleteId = null; render(); };
    document.getElementById("dTitle").onchange = async (e) => { const v = e.target.value.trim(); if (v) { a.title = v; await saveData(); } };
    document.getElementById("dSpec").onchange = async (e) => { a.spec = e.target.value.trim(); await saveData(); };
    document.getElementById("verIn").onchange = async (e) => { a.version = e.target.value.trim() || "v1"; await saveData(); };
    document.getElementById("stageBtn").onclick = async () => {
      a.stage = STAGES[(STAGES.indexOf(a.stage || "draft") + 1) % STAGES.length];
      await saveData(); render();
    };
    document.getElementById("dCaption").onchange = async (e) => { a.caption = e.target.value; await saveData(); };
    document.getElementById("dLink").onchange = async (e) => { a.link = e.target.value.trim(); await saveData(); };
    document.getElementById("cpCapBtn").onclick = () => {
      const txt = document.getElementById("dCaption").value.trim() || a.title;
      copyText(txt, t("copiedCaption"));
    };
    document.getElementById("cpLinkBtn").onclick = () => {
      const lnk = document.getElementById("dLink").value.trim();
      if (!lnk) return;
      copyText(lnk, t("copiedLink"));
    };

    root.querySelectorAll("[data-dch]").forEach((b) => {
      b.onclick = async () => {
        const cid = b.dataset.dch; a.channels = a.channels || [];
        if (!a.channels.includes(cid)) a.channels.push(cid);
        const set = new Set(a.pub || []); if (set.has(cid)) set.delete(cid); else set.add(cid);
        a.pub = [...set]; await saveData(); render();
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
      vid.onloadedmetadata = () => { ui.mediaDuration = vid.duration || 0; };
      vid.ontimeupdate = () => { ui.currentTime = vid.currentTime || 0; const tc = document.getElementById("tcLive"); if (tc && !ui.draftTime) tc.textContent = fmtTime(ui.currentTime); };
      root.querySelectorAll("[data-spd]").forEach((b) => { b.onclick = () => { ui.speed = Number(b.dataset.spd); vid.playbackRate = ui.speed; render(); }; });
      document.getElementById("pinBtn").onclick = () => { vid.pause(); ui.draftTime = fmtTime(vid.currentTime); render(); document.getElementById("noteIn")?.focus(); };
    }
    root.querySelectorAll("[data-seek]").forEach((b) => {
      b.onclick = () => {
        const vEl = document.getElementById("revVid"); const tc = document.getElementById("tcLive");
        if (tc) tc.textContent = b.dataset.seek; if (vEl) vEl.currentTime = parseTime(b.dataset.seek);
      };
    });
    root.querySelectorAll("[data-rm-tg]").forEach((x) => {
      x.onclick = async (e) => { e.stopPropagation(); const rm = data.tags.splice(Number(x.dataset.rmTg), 1)[0]; ui.draftTags = ui.draftTags.filter((tg) => tg !== rm); await saveData(); render(); };
    });
    root.querySelectorAll("[data-qt]").forEach((b) => {
      b.onclick = () => { const tg = b.dataset.qt; ui.draftTags = ui.draftTags.includes(tg) ? ui.draftTags.filter((x) => x !== tg) : [...ui.draftTags, tg]; render(); };
    });
    document.getElementById("toggleTagInBtn").onclick = () => { ui.addingTag = !ui.addingTag; render(); };
    if (ui.addingTag) {
      const saveNewTag = async () => { const val = document.getElementById("inlineTagIn").value.trim(); if (val && !data.tags.includes(val)) data.tags.push(val); ui.addingTag = false; await saveData(); render(); };
      document.getElementById("inlineTagSave").onclick = saveNewTag;
      document.getElementById("inlineTagIn").onkeydown = (e) => { if (e.key === "Enter") saveNewTag(); if (e.key === "Escape") { ui.addingTag = false; render(); } };
    }
    document.getElementById("addNoteBtn").onclick = async () => {
      const txt = document.getElementById("noteIn").value.trim();
      if (!txt && !ui.draftTags.length) { toast(t("pickTagFirst")); return; }
      data.notes[a.id] = [...(data.notes[a.id] || []), { time: ui.draftTime, tags: [...ui.draftTags], text: txt }];
      ui.draftTags = []; ui.draftTime = ""; await saveData(); toast(t("addedNote")); render();
    };
    root.querySelectorAll("[data-del-n]").forEach((b) => { b.onclick = async () => { data.notes[a.id] = (data.notes[a.id] || []).filter((_, i) => i !== Number(b.dataset.delN)); await saveData(); render(); }; });
    document.getElementById("delAssetBtn").onclick = async () => {
      if (ui.confirmDeleteId !== a.id) { ui.confirmDeleteId = a.id; render(); return; }
      data.assets = data.assets.filter((x) => x.id !== a.id); delete data.notes[a.id];
      ui.confirmDeleteId = null; ui.reviewId = null; ui.view = "main"; await saveData(); render();
    };
    document.getElementById("copyBriefBtn").onclick = () => {
      const curTxt = document.getElementById("noteIn").value.trim();
      const all = [...(data.notes[a.id] || [])];
      if (curTxt || ui.draftTags.length) all.push({ time: ui.draftTime, tags: [...ui.draftTags], text: curTxt });
      if (!all.length) { toast(t("pickTagFirst")); return; }
      const lines = all.map((n, i) => `${i + 1}. ${n.time ? `[${n.time}] ` : ""}${n.tags?.length ? `[${n.tags.join(" / ")}] ` : ""}${n.text}`).join("\n");
      copyText(`[Revision Brief · ${a.id} (${a.version || "v1"}) ${a.title}]\n${ui.mediaName ? `File: ${ui.mediaName}\n` : ""}${a.link ? `Path: ${a.link}\n` : ""}Changes requested:\n${lines}`, t("copiedBrief"));
    };
  }

  function filteredAssets() {
    const q = ui.query.trim().toLowerCase();
    return data.assets.filter((a) => {
      const s = assetState(a);
      const nCnt = (data.notes[a.id] || []).length;
      if (ui.filter === "pending" && s !== "pending") return false;
      if (ui.filter === "partial" && s !== "partial") return false;
      if (ui.filter === "shipped" && s !== "shipped") return false;
      if (ui.filter === "review" && nCnt === 0) return false;
      if (!q) return true;
      const notesTxt = (data.notes[a.id] || []).map((n) => `${n.text} ${(n.tags || []).join(" ")}`).join(" ");
      return `${a.id} ${a.title} ${a.spec || ""} ${a.caption || ""} ${inferFormat(a)} ${notesTxt}`.toLowerCase().includes(q);
    });
  }

  function renderAssets(root) {
    const list = filteredAssets();
    const filters = [["all", t("fltAll")], ["pending", t("fltPending")], ["partial", t("fltPartial")], ["shipped", t("fltShipped")], ["review", t("fltReview")]];
    const filterBar = `<div class="filters">${filters.map(([k, lbl]) => `<button class="flt ${ui.filter === k ? "active" : ""}" data-flt="${k}" type="button">${lbl}</button>`).join("")}</div>`;

    if (!list.length) {
      root.innerHTML = `${filterBar}<div class="empty-state">${t("emptyAssets")}</div>`;
      root.querySelectorAll("[data-flt]").forEach((b) => { b.onclick = () => { ui.filter = b.dataset.flt; render(); }; });
      return;
    }

    if (data.layout === "grid") {
      root.innerHTML = `${filterBar}
        <div class="mtx-wrap">
          <table class="mtx-tbl">
            <thead>
              <tr>
                <th class="left">${data.lang === "zh" ? "成品" : "ASSET"}</th>
                ${data.channels.map((c) => `<th class="mtx-th" title="${esc(c.full)}">${esc(c.short)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${list.map((a) => {
                const nCnt = (data.notes[a.id] || []).length;
                return `
                  <tr class="mtx-tr">
                    <td>
                      <div class="mtx-asset" data-open="${esc(a.id)}">
                        <span class="mtx-code">${esc(a.id)}</span>
                        <span class="mtx-name" title="${esc(a.title)}">${esc(a.title)}</span>
                        ${nCnt ? `<span class="mtx-pip" title="${noteLabel(nCnt)}"></span>` : ""}
                      </div>
                    </td>
                    ${data.channels.map((c) => {
                      const targeted = (a.channels || []).includes(c.id);
                      const shipped = targeted && (a.pub || []).includes(c.id);
                      const cls = shipped ? "shipped" : (targeted ? "queued" : "untracked");
                      return `<td class="mtx-cell"><button class="pad ${cls}" data-pad="${esc(a.id)}::${esc(c.id)}" title="${esc(a.id)} → ${esc(c.full)}" type="button"></button></td>`;
                    }).join("")}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <div class="mtx-legend">
          <span class="lg-item"><span class="lg-box lg-ship"></span>${t("lgShip")}</span>
          <span class="lg-item"><span class="lg-box lg-q"></span>${t("lgQ")}</span>
          <span class="lg-item"><span class="lg-box lg-off"></span>${t("lgOff")}</span>
        </div>
      `;
    } else {
      root.innerHTML = `${filterBar}${list.map((a) => {
        const s = assetState(a);
        const nCnt = (data.notes[a.id] || []).length;
        const validIds = new Set(data.channels.map((c) => c.id));
        const chs = (a.channels || []).filter((id) => validIds.has(id));
        return `
          <div class="row">
            ${mediaFrameHtml(a, s)}
            <div class="row-mid">
              <div class="row-title ${s === "shipped" ? "muted" : ""} row-click" data-open="${esc(a.id)}">
                <span class="asset-code">${esc(a.id)}</span><span class="row-ttext">${esc(a.title)}</span><span class="ver-pill">${esc(a.version || "v1")}</span>
              </div>
              ${a.spec ? `<div class="row-sub">${esc(a.spec)}</div>` : ""}
              <div class="ch-row">
                ${chs.map((cid) => {
                  const c = chById(cid); const on = (a.pub || []).includes(cid);
                  return `<button class="ch-chip ${on ? "pub" : ""}" data-ach="${esc(a.id)}::${esc(cid)}" title="${esc(c.full)}" type="button">${on ? "✓ " : ""}${esc(c.short)}</button>`;
                }).join("")}
              </div>
            </div>
            <div class="row-r">
              <button class="rev-link ${nCnt ? "has-fb" : ""}" data-open="${esc(a.id)}" type="button">${nCnt ? noteLabel(nCnt) : t("reviewBtn")}</button>
            </div>
          </div>
        `;
      }).join("")}`;
    }

    root.querySelectorAll("[data-flt]").forEach((b) => { b.onclick = () => { ui.filter = b.dataset.flt; render(); }; });
    root.querySelectorAll("[data-ach]").forEach((b) => {
      b.onclick = async () => {
        const [aid, cid] = b.dataset.ach.split("::"); const a = data.assets.find((x) => x.id === aid); if (!a) return;
        const set = new Set(a.pub || []); if (set.has(cid)) set.delete(cid); else set.add(cid);
        a.pub = [...set]; await saveData(); render();
      };
    });
    root.querySelectorAll("[data-pad]").forEach((b) => {
      b.onclick = async () => {
        const [aid, cid] = b.dataset.pad.split("::"); const a = data.assets.find((x) => x.id === aid); if (!a) return;
        a.channels = a.channels || []; a.pub = a.pub || [];
        if (!a.channels.includes(cid)) a.channels.push(cid);
        else if (!a.pub.includes(cid)) a.pub.push(cid);
        else a.pub = a.pub.filter((x) => x !== cid);
        await saveData(); render();
      };
    });
    root.querySelectorAll("[data-open]").forEach((b) => {
      b.onclick = () => { ui.reviewId = b.dataset.open; ui.view = "review"; ui.draftTags = []; ui.draftTime = ""; ui.confirmDeleteId = null; render(); };
    });
  }

  function renderToday(root) {
    // 7-day history + today live total
    const sched = data.channels.filter((c) => c.target > 0);
    const todayTarget = sched.reduce((s, c) => s + Number(c.target || 0), 0);
    const todayPosted = sched.reduce((s, c) => s + Number(data.dailyCounts[c.id] || 0), 0);
    const md = new Date().toISOString().slice(5, 10);
    const recent = [...(data.history || []).slice(-6), { date: md, posted: todayPosted, target: todayTarget }];
    while (recent.length < 7) recent.unshift({ date: "—", posted: 0, target: todayTarget || 1 });
    const weekTotal = recent.reduce((s, d) => s + Number(d.posted || 0), 0);
    let streak = 0;
    const startIdx = recent[recent.length - 1].posted > 0 ? recent.length - 1 : recent.length - 2;
    for (let i = startIdx; i >= 0; i--) { if (recent[i].posted > 0) streak++; else break; }

    const streakHtml = `
      <div class="streak-card">
        <div class="streak-top">
          <span>${t("streakTitle")(weekTotal, streak)}</span>
          <button class="rev-link" id="copyWeeklyBtn" type="button" style="color:var(--accent);padding:1px 4px;">${t("weeklyBtn")}</button>
        </div>
        <div class="streak-bars">
          ${recent.map((d) => {
            const pct = d.target > 0 ? Math.min(100, Math.round((d.posted / d.target) * 100)) : 0;
            const cls = d.posted >= d.target && d.target > 0 ? "full" : (d.posted > 0 ? "has" : "");
            return `<div class="sb-col" title="${esc(d.date)}: ${d.posted}/${d.target}"><div class="sb-bar ${cls}" style="height:${Math.max(18, pct)}%;"></div><span class="sb-lbl">${esc(d.date.slice(-2))}</span></div>`;
          }).join("")}
        </div>
      </div>
    `;

    // Low runway banner (< 2 days)
    const lowChs = sched.filter((c) => chRunwayDays(c) < 2);
    const banner = lowChs.length
      ? `<div class="stockout">${t("stockMissing")(lowChs.length, lowChs.slice(0, 4).map((m) => esc(m.short)).join(data.lang === "zh" ? "、" : ", "))}</div>`
      : `<div class="stockout ok"><strong>${t("stockOk")}</strong></div>`;

    // Anti-duplicate recommendation tracking
    const usedIds = new Set();

    root.innerHTML = streakHtml + banner + data.channels.map((c) => {
      const cnt = Number(data.dailyCounts[c.id] || 0);
      const done = chDone(c);
      const part = c.target > 1 && cnt > 0 && cnt < c.target;
      const rw = chRunwayDays(c);
      const rwCls = rw === null ? "rw-muted" : (rw < 2 ? "rw-red" : (rw < 5 ? "rw-warn" : "rw-ok"));
      const rwTxt = rw === null ? t("rwAdhoc") : t("rwDay")(rw);

      const candidates = data.assets.filter((a) => (a.channels || []).includes(c.id) && !(a.pub || []).includes(c.id));
      const rec = candidates.find((a) => !usedIds.has(a.id)) || candidates[0];
      if (rec) usedIds.add(rec.id);

      return `
        <div class="row">
          <button class="ring ${done ? "ring-done" : (part ? "ring-part" : "")}" data-step-ch="${esc(c.id)}" type="button" style="margin-top:3px;"></button>
          <div class="row-mid row-click" data-step-ch="${esc(c.id)}">
            <div class="row-title ${done ? "muted" : ""}">${esc(c.full)}</div>
            <div class="row-sub">${rec ? `${t("stockRec")}${esc(rec.id)} ${esc(rec.title)}` : t("noStock")}</div>
          </div>
          <div class="row-r">
            <span class="rw-pill ${rwCls}">${rwTxt}</span>
            <span style="font-family:var(--mono);font-size:10px;color:var(--fg-3);">${done ? "✓ " : ""}${cnt}/${c.target || "—"}</span>
          </div>
        </div>
      `;
    }).join("") + `
      <div class="today-bar">
        <button class="txt-btn" id="openManageBtn" type="button" style="font-size:10.5px;">${t("mManage").replace("…", "")}</button>
        <button class="txt-btn pri" id="newDayBtn" type="button" style="font-size:10.5px;">${t("newDayBtn")}</button>
      </div>
    `;

    root.querySelectorAll("[data-step-ch]").forEach((el) => {
      el.onclick = async () => {
        const c = chById(el.dataset.stepCh); const cur = Number(data.dailyCounts[c.id] || 0);
        const max = c.target > 0 ? c.target : 1; data.dailyCounts[c.id] = cur >= max ? 0 : cur + 1;
        await saveData(); render();
      };
    });
    document.getElementById("copyWeeklyBtn").onclick = () => {
      const rows = recent.map((d) => `- ${d.date}: ${d.posted}/${d.target}`).join("\n");
      copyText(`## Launch Desk Weekly (${weekTotal} posted · ${streak}d streak)\n${rows}`, t("copiedWeekly"));
    };
    document.getElementById("openManageBtn").onclick = () => { ui.view = "manage"; render(); };
    document.getElementById("newDayBtn").onclick = async () => {
      const snap = { date: md, posted: todayPosted, target: todayTarget };
      const hist = (data.history || []).filter((h) => h.date !== md);
      hist.push(snap);
      data.history = hist.slice(-30);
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
    root.querySelectorAll("[data-cp-sp]").forEach((b) => { b.onclick = () => copyText(`[Spark Intake] ${data.sparks[Number(b.dataset.cpSp)].text}`, t("copiedSpark")); });
    root.querySelectorAll("[data-rm-sp]").forEach((b) => { b.onclick = async () => { data.sparks.splice(Number(b.dataset.rmSp), 1); await saveData(); render(); }; });
  }

  function render() {
    applyChrome(); renderDeck(); renderTabs(); renderFooter();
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
      ui.view = "main"; ui.tab = "assets"; ui.searchOpen = !ui.searchOpen; if (!ui.searchOpen) ui.query = "";
      render(); if (ui.searchOpen) document.getElementById("searchIn").focus();
    };
    document.getElementById("searchIn").oninput = (e) => { ui.query = e.target.value; renderAssets(document.getElementById("mainView")); };
    document.getElementById("searchClearBtn").onclick = () => { ui.query = ""; ui.searchOpen = false; render(); };
    document.getElementById("addAssetBtn").onclick = () => { ui.view = "create"; ui.createMode = "single"; ui.createTargets = []; ui.createFmt = "16:9"; render(); };
    document.getElementById("mManage").onclick = () => { mMenu.hidden = true; ui.view = "manage"; render(); };
    document.getElementById("mTheme").onclick = async () => { data.theme = data.theme === "light" ? "dark" : "light"; await saveData(); render(); };
    document.getElementById("mLang").onclick = async () => { data.lang = data.lang === "zh" ? "en" : "zh"; await saveData(); render(); };
    document.getElementById("mExport").onclick = () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `launch-desk-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
      URL.revokeObjectURL(url); toast(t("exported"));
    };
    document.getElementById("mImport").onclick = () => document.getElementById("jsonImportIn").click();
    document.getElementById("jsonImportIn").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const parsed = normalize(JSON.parse(await f.text())); if (parsed) { data = parsed; ui.view = "main"; await saveData(); render(); toast(t("imported")); } else toast(t("badJson")); }
      catch { toast(t("badJson")); }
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
      const doneList = sched.filter(chDone).map((c) => c.short);
      const lowList = sched.filter((c) => chRunwayDays(c) < 2).map((c) => `${c.short}(${chRunwayDays(c)}d)`);
      const revs = Object.entries(data.notes).filter(([, arr]) => arr.length).map(([id, arr]) => `${id}(${arr.length})`);
      const lines = [
        `## Launch Desk Check-in (${new Date().toISOString().slice(0, 10)})`,
        `- Shipped: ${shipped.length ? shipped.join("; ") : "none"}`,
        partial.length ? `- Partial: ${partial.join("; ")}` : "",
        `- Today (${doneList.length}/${sched.length}): ${doneList.join(", ") || "none"}`,
        lowList.length ? `- Low stock (<2d): ${lowList.join(", ")}` : "",
        revs.length ? `- Revisions queued: ${revs.join(", ")}` : ""
      ].filter(Boolean);
      copyText(lines.join("\n"), t("copiedCheckin"));
    };
  }

  (async function init() { await loadData(); bindGlobal(); render(); readHost(); })();
})();
