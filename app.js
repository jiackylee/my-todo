// ============================================================
// 营销总监日报 —— 固定栏目 + 每日 routine
// ============================================================

const STORAGE_KEY = "marketing-dashboard-v1";

// 固定栏目与 routine 内容
const CATEGORIES = [
  {
    id: "short-video",
    group: "公域获客",
    name: "短视频矩阵营销",
    icon: "🎬",
    routines: [
      "各账号昨日：播放量 / 涨粉 / 互动数据回看",
      "今日发布计划：哪几个号发什么内容",
      "待审核的脚本 / 成片",
      "爆款追踪：突破阈值的视频是否追投 / 二剪",
      "评论区维护：高互动视频置顶 / 回复",
    ],
  },
  {
    id: "live-streaming",
    group: "公域获客",
    name: "直播矩阵营销",
    icon: "📺",
    routines: [
      "昨晚开播复盘：GMV / 在线峰值 / 转化率",
      "今日开播排期：主播 + 时段 + 选品",
      "直播间预热：短视频预告 / 私域通知",
      "异常主播 / 异常场次：人货场卡点排查",
      "头部主播 / 达人 BD 进展",
    ],
  },
  {
    id: "ads",
    group: "公域获客",
    name: "广告投放",
    icon: "💰",
    routines: [
      "各平台昨日消耗 + ROI 看板（巨量 / 千川 / 微信 / 百度）",
      "异常预警：消耗超标 / CPA 飙升 / 素材衰退",
      "待审创意素材：送审 / 上线",
      "新计划测试结果：A/B 实验跟踪",
      "投放预算燃尽进度",
    ],
  },
  {
    id: "wecom-friends",
    group: "私域经营",
    name: "企业微信好友经营",
    icon: "👥",
    routines: [
      "今日新增好友目标 + 实际",
      "今日朋友圈发布安排",
      "高价值客户私聊待跟进列表",
      "用户标签维护 / 分层情况",
      "销售 / 客服 SOP 执行检查",
    ],
  },
  {
    id: "groups",
    group: "私域经营",
    name: "群经营",
    icon: "💬",
    routines: [
      "各群昨日活跃度 / 异常静默群",
      "今日群内容计划：早安 / 福利 / 话题",
      "拉新引导：从短视频 / 直播向社群导流",
      "异常处理：广告号 / 投诉 / 退群预警",
      "群裂变活动进度",
    ],
  },
  {
    id: "loyalty",
    group: "私域经营",
    name: "老客户口碑营销",
    icon: "⭐",
    routines: [
      "待回访客户名单（NPS / 满意度）",
      "转介绍激励状态",
      "复购触达计划：短信 / 私信 / 优惠",
      "差评 / 投诉处理进度",
      "优质 UGC 收集 + 二次传播",
    ],
  },
  {
    id: "leads",
    group: "商机转化",
    name: "线索经营",
    icon: "🎯",
    routines: [
      "昨日新增线索数 + 渠道分布",
      "待跟进列表：SDR 团队卡点",
      "转化漏斗：意向 → 成单各环节",
      "流失线索召回名单",
      "高价值线索升级处理",
    ],
  },
];

const GROUP_ORDER = ["公域获客", "私域经营", "商机转化"];
const GROUP_ICONS = { 公域获客: "🌐", 私域经营: "🏠", 商机转化: "🎯" };

// ============================================================
// 状态管理：每日自动重置
// ============================================================

function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && parsed.date === todayKey()) return parsed.status || {};
  } catch {
    /* ignore */
  }
  return {};
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ date: todayKey(), status: status })
  );
}

let status = loadState();

// ============================================================
// 渲染
// ============================================================

const groupsEl = document.getElementById("groups");
const dateEl = document.getElementById("today-date");
const counterEl = document.getElementById("total-counter");
const progressEl = document.getElementById("progress-fill");

function routineKey(catId, idx) {
  return `${catId}::${idx}`;
}

function isDone(catId, idx) {
  return !!status[routineKey(catId, idx)];
}

function setDone(catId, idx, val) {
  status[routineKey(catId, idx)] = val;
  saveState();
}

function renderDate() {
  const d = new Date();
  const weekday = ["日", "一", "二", "三", "四", "五", "六"][d.getDay()];
  dateEl.textContent = `${d.getFullYear()} 年 ${
    d.getMonth() + 1
  } 月 ${d.getDate()} 日 · 周${weekday}`;
}

function updateTotals() {
  let total = 0;
  let done = 0;
  for (const cat of CATEGORIES) {
    total += cat.routines.length;
    for (let i = 0; i < cat.routines.length; i++) {
      if (isDone(cat.id, i)) done++;
    }
  }
  counterEl.textContent = `${done} / ${total}`;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  progressEl.style.width = `${pct}%`;
}

function renderCard(cat) {
  const card = document.createElement("article");
  card.className = "category-card";
  card.dataset.catId = cat.id;

  const total = cat.routines.length;
  const doneCount = cat.routines.filter((_, i) => isDone(cat.id, i)).length;

  card.innerHTML = `
    <header class="card-header">
      <div class="card-title">
        <span class="card-icon">${cat.icon}</span>
        <span>${cat.name}</span>
      </div>
      <span class="card-progress ${
        doneCount === total ? "complete" : ""
      }">${doneCount}/${total}</span>
    </header>
    <ul class="routine-list"></ul>
  `;

  const list = card.querySelector(".routine-list");
  cat.routines.forEach((text, idx) => {
    const li = document.createElement("li");
    const done = isDone(cat.id, idx);
    li.className = "routine-item" + (done ? " done" : "");
    li.innerHTML = `
      <input type="checkbox" class="routine-checkbox" ${done ? "checked" : ""}
        aria-label="标记完成" />
      <span class="routine-text">${text}</span>
    `;
    li.addEventListener("click", (e) => {
      // checkbox 原生点击也会冒泡上来，避免双切
      if (e.target.tagName !== "INPUT") {
        const cb = li.querySelector(".routine-checkbox");
        cb.checked = !cb.checked;
      }
      const cb = li.querySelector(".routine-checkbox");
      setDone(cat.id, idx, cb.checked);
      li.classList.toggle("done", cb.checked);
      updateCardProgress(card, cat);
      updateTotals();
    });
    list.appendChild(li);
  });

  return card;
}

function updateCardProgress(cardEl, cat) {
  const total = cat.routines.length;
  const doneCount = cat.routines.filter((_, i) => isDone(cat.id, i)).length;
  const tag = cardEl.querySelector(".card-progress");
  tag.textContent = `${doneCount}/${total}`;
  tag.classList.toggle("complete", doneCount === total);
}

function render() {
  groupsEl.innerHTML = "";

  for (const groupName of GROUP_ORDER) {
    const groupCats = CATEGORIES.filter((c) => c.group === groupName);
    if (groupCats.length === 0) continue;

    const groupEl = document.createElement("section");
    groupEl.className = "group";
    groupEl.innerHTML = `
      <h2 class="group-title">
        <span>${GROUP_ICONS[groupName] || ""}</span>
        <span>${groupName}</span>
      </h2>
      <div class="group-grid"></div>
    `;

    const grid = groupEl.querySelector(".group-grid");
    for (const cat of groupCats) {
      grid.appendChild(renderCard(cat));
    }
    groupsEl.appendChild(groupEl);
  }

  updateTotals();
}

renderDate();
render();
