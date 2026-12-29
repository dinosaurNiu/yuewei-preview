
/* 访问口令轻量门禁（防路人误入与搜索引擎抓取；带 ?k=yw2026 自动免输解锁并记住手机设备） */
(function() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  var host = window.location.hostname || "";
  if (host === "localhost" || host === "127.0.0.1" || host.indexOf("192.168.") === 0) return;

  var STORAGE_KEY = "yw_preview_pass_ok_v1";
  var TARGET_SIMPLE = "yw2026";
  try {
    var params = new URLSearchParams(window.location.search || "");
    var k = (params.get("k") || "").trim();
    if (k === TARGET_SIMPLE) {
      localStorage.setItem(STORAGE_KEY, "1");
      params.delete("k");
      var cleanQ = params.toString();
      var cleanUrl = window.location.pathname + (cleanQ ? "?" + cleanQ : "") + (window.location.hash || "");
      if (window.history && window.history.replaceState) window.history.replaceState(null, "", cleanUrl);
      return;
    }
    if (localStorage.getItem(STORAGE_KEY) === "1") return;
  } catch (_) {}

  document.documentElement.style.visibility = "hidden";
  window.addEventListener("DOMContentLoaded", function() {
    document.documentElement.style.visibility = "visible";
    var gate = document.createElement("div");
    gate.id = "ywAccessGate";
    gate.style.cssText = "position:fixed;inset:0;z-index:99999;background:var(--bg,#f6f5f1);display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;";
    gate.innerHTML = [
      '<div style="max-width:360px;width:100%;background:var(--panel,#fff);border:1px solid rgba(0,0,0,0.12);border-radius:16px;padding:26px 24px;box-shadow:0 12px 32px rgba(0,0,0,0.08);text-align:center;">',
      '  <div style="width:36px;height:36px;border-radius:10px;background:#1a1c22;color:#f3dfb8;display:inline-flex;align-items:center;justify-content:center;font-weight:800;margin-bottom:12px;">跃</div>',
      '  <h2 style="font-size:17px;margin-bottom:6px;color:var(--ink,#16181d);">跃维求职 · 内部预览</h2>',
      '  <p style="font-size:13px;color:var(--muted,#6e727c);margin-bottom:16px;">请输入内部预览口令继续查看（验证一次后本手机自动记住）</p>',
      '  <input id="ywGateInput" type="password" placeholder="输入预览口令" style="width:100%;height:40px;padding:0 12px;border:1px solid rgba(0,0,0,0.2);border-radius:9px;font-size:15px;margin-bottom:10px;outline:none;" />',
      '  <div id="ywGateErr" style="font-size:12.5px;color:#b91c1c;min-height:18px;margin-bottom:6px;"></div>',
      '  <button id="ywGateBtn" type="button" style="width:100%;height:40px;border:none;border-radius:9px;background:#1a1c22;color:#f6e6c5;font-size:14px;font-weight:650;cursor:pointer;">进入预览</button>',
      '</div>'
    ].join("");
    document.body.appendChild(gate);
    var inp = document.getElementById("ywGateInput");
    var btn = document.getElementById("ywGateBtn");
    var err = document.getElementById("ywGateErr");
    function check() {
      var val = (inp.value || "").trim().toLowerCase();
      if (val === TARGET_SIMPLE) {
        try { localStorage.setItem(STORAGE_KEY, "1"); } catch (_) {}
        gate.remove();
      } else {
        err.textContent = "口令不正确，请重试";
      }
    }
    btn.addEventListener("click", check);
    inp.addEventListener("keydown", function(e) { if (e.key === "Enter") check(); });
    setTimeout(function() { inp.focus(); }, 60);
  });
})();

/* 跃维求职 · 合并后 8 册统一课程目录树、日夜模式开关与跨模块统一顶栏（Prism 课程 × 小钻求职工作台） */
(function() {
  try {
    var savedMode = typeof localStorage !== "undefined" ? localStorage.getItem("yw_color_mode") : null;
    if (savedMode === "dark" && typeof document !== "undefined" && document.documentElement) {
      document.documentElement.setAttribute("data-color-mode", "dark");
    }
  } catch (_) {}
})();

window.toggleYwColorMode = function() {
  if (typeof document === "undefined" || !document.documentElement) return;
  var cur = document.documentElement.getAttribute("data-color-mode") === "dark" ? "dark" : "light";
  var next = cur === "dark" ? "light" : "dark";
  if (next === "dark") {
    document.documentElement.setAttribute("data-color-mode", "dark");
  } else {
    document.documentElement.removeAttribute("data-color-mode");
  }
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem("yw_color_mode", next);
  } catch (_) {}
  var btn = document.getElementById("ywThemeToggleBtn");
  if (btn) {
    btn.textContent = next === "dark" ? "☀️ 换成日间模式" : "🌙 夜间模式";
  }
};

window.YW_CATALOG = {
  meta: {
    brand: "跃维求职",
    subtitle: "Prism 统一课程 × 小钻求职工作台",
    totalVolumes: 8,
    totalChapters: 44,
    totalLessons: 468,
    tracks: [
      { id: "all", name: "全部课程（双栈合并 8 册）", desc: "适合同时投递搜广推、生成式推荐与大模型岗位的同学" },
      { id: "llm", name: "主投大模型与 Agent 岗", desc: "重点看第 1、2、4、5、6、7、8 册" },
      { id: "sra", name: "主投搜索 / 推荐 / 广告岗", desc: "重点看第 1、2、3、4、6、7、8 册" }
    ]
  },
  volumes: [
    {
      id: "v1",
      num: "第一册",
      title: "序列建模与大模型基础（双线公共基础）",
      tracks: ["llm", "sra"],
      summary: "把大模型和现代序列推荐共用的底层组件一次讲透：分词与 ID Embedding、注意力机制、省 KV 缓存、位置编码、FFN 与 MoE。",
      chapters: [
        {
          num: "第 1 章", title: "输入表示：词表分词与百亿级稀疏 ID Embedding",
          lessons: [
            { id: "1.1", title: "BPE / SentencePiece 分词与搜广推动态哈希 ID 查表对比", status: "outline", mins: 18 },
            { id: "1.2", title: "稠密词表权重共享 vs 推荐系统参数服务器动态准入与淘汰", status: "outline", mins: 22 }
          ]
        },
        {
          num: "第 2 章", title: "注意力机制与 KV 缓存（核心公共章）",
          lessons: [
            { id: "2.1", title: "缩放点积注意力、因果掩码与 Prefill / Decode 两阶段瓶颈", status: "outline", mins: 20 },
            { id: "2.2", title: "省 KV 缓存：MHA、MQA、GQA 与 MLA 手算账", status: "full", mins: 25, resumeCase: "llm_mla", tag: "高频必考" },
            { id: "2.3", title: "FlashAttention：为什么不改公式也能提速省显存", status: "outline", mins: 22 }
          ]
        },
        {
          num: "第 3 章", title: "位置编码、归一化与稀疏 MoE",
          lessons: [
            { id: "3.1", title: "RoPE 旋转位置编码与长上下文外推（NTK / YaRN）", status: "outline", mins: 20 },
            { id: "3.2", title: "LayerNorm 到 RMSNorm，Pre-Norm 与 Post-Norm 梯度差异", status: "outline", mins: 16 },
            { id: "3.3", title: "稀疏激活 MoE（DeepSeekMoE）路由负载均衡与多任务 MMoE 的区别", status: "full", mins: 22, resumeCase: "rec_rankmixer", tag: "双线易混" }
          ]
        }
      ]
    },
    {
      id: "v2",
      num: "第二册",
      title: "检索、向量索引与多路召回（搜广推 × RAG 共用）",
      tracks: ["sra", "llm"],
      summary: "从搜广推百亿候选双塔召回到 Agent RAG 向量检索：讲清楚内积检索、采样偏置纠偏与 HNSW / IVF 近似索引的延迟折中。",
      chapters: [
        {
          num: "第 4 章", title: "评估指标与概率校准基础",
          lessons: [
            { id: "4.1", title: "AUC 的物理意义、三种算分方法与手写同分处理", status: "full", mins: 20, resumeCase: "rec_rankmixer", tag: "手撕高频" },
            { id: "4.2", title: "为什么全站 AUC 涨了线上却跌了：GAUC 与辛普森悖论", status: "outline", mins: 18 },
            { id: "4.3", title: "负采样后的预测概率偏移与校准公式（PCOC / Log-Odds 修正）", status: "outline", mins: 18 }
          ]
        },
        {
          num: "第 5 章", title: "双塔召回与近似向量索引（Faiss IVF / HNSW）",
          lessons: [
            { id: "5.1", title: "为什么召回阶段跑不动交叉网络：双塔内积与 logQ 采样纠偏", status: "full", mins: 24, resumeCase: "rec_recall", tag: "核心必读" },
            { id: "5.2", title: "Faiss IVF 与 HNSW 参数怎么调：召回重合率与 P95 耗时折中", status: "outline", mins: 22 },
            { id: "5.3", title: "带过滤条件的向量检索（只剩 1% 合格候选时怎么防漏检）", status: "outline", mins: 20 }
          ]
        }
      ]
    },
    {
      id: "v3",
      num: "第三册",
      title: "精排特征交叉、万级长序列与多目标学习",
      tracks: ["sra"],
      summary: "聚焦搜广推核心精排链路：从交叉熵校准守恒、DIN / DCN-v2 / RankMixer 到万级用户行为序列预计算（SIM / TWIN）与多目标 PLE。",
      chapters: [
        {
          num: "第 6 章", title: "特征交叉演进：从 LR、DCN-v2 到 RankMixer",
          lessons: [
            { id: "6.1", title: "点击率预估为什么用交叉熵不用均方误差：梯度 p̂ - y 与校准守恒", status: "outline", mins: 20 },
            { id: "6.2", title: "MLP、DCN-v2 到 RankMixer：怎么提高 GPU 算力利用率（MFU）", status: "full", mins: 25, resumeCase: "rec_rankmixer", tag: "前沿精排" }
          ]
        },
        {
          num: "第 7 章", title: "用户行为序列建模：从 DIN 到万级序列 TWIN / HSTU",
          lessons: [
            { id: "7.1", title: "从目标注意力（DIN）到万级序列预计算（TWIN / HSTU）", status: "full", mins: 28, resumeCase: "rec_rankmixer", tag: "合并标杆" },
            { id: "7.2", title: "多目标学习：MMoE、PLE 跷跷板效应与 ESMM 样本选择偏差", status: "outline", mins: 24 }
          ]
        }
      ]
    },
    {
      id: "v4",
      num: "第四册",
      title: "强化学习与多目标偏好对齐（Agentic RL × 推荐对齐共用）",
      tracks: ["llm", "sra"],
      summary: "从 PPO、DPO 到 DeepSeek GRPO 与多维奖励合成（GDPO），同时打通大模型后训练防刷分与推荐系统多目标生态对齐。",
      chapters: [
        {
          num: "第 8 章", title: "DPO、GRPO 与多维奖励设计",
          lessons: [
            { id: "8.1", title: "从 PPO 到 GRPO：去掉 Critic 模型后优势值怎么算", status: "outline", mins: 24 },
            { id: "8.2", title: "多维奖励怎么合才不塌缩：GDPO 分维归一化与防钻空子门槛", status: "full", mins: 26, resumeCase: "rec_recall", tag: "跨线核心" },
            { id: "8.3", title: "RL 训练跑起来数据在哪流转：推理、训练、沙箱与奖励链路排障", status: "outline", mins: 25 }
          ]
        }
      ]
    },
    {
      id: "v5",
      num: "第五册",
      title: "Agent 工程架构（Agent Harness）",
      tracks: ["llm"],
      summary: "不是调个框架跑 Demo，而是把生产级智能体的循环编排、前缀缓存命中、四层记忆、工具沙箱和评测自迭代逐一拆清。",
      chapters: [
        {
          num: "第 9 章", title: "编排模式、上下文工程与前缀缓存",
          lessons: [
            { id: "9.1", title: "Agent Harness 总览：9 行循环外面到底包了哪几层工程", status: "outline", mins: 20 },
            { id: "9.2", title: "成本与缓存：每轮重读全部历史，怎么让前缀缓存稳定命中", status: "full", mins: 26, resumeCase: "agent_cache", tag: "工程高频" },
            { id: "9.3", title: "工具接入（MCP）、沙箱权限隔离与防提示词注入边界", status: "outline", mins: 22 },
            { id: "9.4", title: "Agent 评测：pass@k 与 pass^k 的区别及失败轨迹归因", status: "outline", mins: 20 }
          ]
        }
      ]
    },
    {
      id: "v6",
      num: "第六册",
      title: "生成式搜广推与 Agentic Search（双方向合流卷）",
      tracks: ["sra", "llm"],
      summary: "一边是平台主动生成推荐结果的 Semantic ID / TIGER / OneRec，一边是模型主动多轮检索的 Search-R1 与 Deep Research。",
      chapters: [
        {
          num: "第 10 章", title: "商品语义 ID（RQ-VAE）与端到端生成式推荐 OneRec",
          lessons: [
            { id: "10.1", title: "生成式推荐 OneRec：RQ-VAE 语义 ID 撞号处理与多目标对齐", status: "full", mins: 28, resumeCase: "rec_recall", tag: "2026前沿" },
            { id: "10.2", title: "Search-R1 与 Agentic Search：多轮检索强化学习怎么设计奖励", status: "outline", mins: 24 }
          ]
        }
      ]
    },
    {
      id: "v7",
      num: "第七册",
      title: "推理加速、广告机制与线上 A/B 实验",
      tracks: ["llm", "sra"],
      summary: "聚焦线上服务真实约束：vLLM PagedAttention / SGLang RadixAttention、广告拍卖与 oCPC 出价校准、分层 A/B 实验干扰。",
      chapters: [
        {
          num: "第 11 章", title: "在线推理框架与实验统计科学",
          lessons: [
            { id: "11.1", title: "vLLM PagedAttention 与 SGLang RadixAttention 源码级对比", status: "outline", mins: 24 },
            { id: "11.2", title: "广告 oCPC 出价校准与共享预算对用户分组 A/B 实验的跨组干扰", status: "outline", mins: 22 }
          ]
        }
      ]
    },
    {
      id: "v8",
      num: "第八册",
      title: "大厂真题母题库与主流模型精读",
      tracks: ["llm", "sra"],
      summary: "汇总搜广推清洗后面经与大模型 Agent 连环母题，配套 DeepSeek / Qwen / Kimi / GLM 代际架构对照。",
      chapters: [
        {
          num: "第 12 章", title: "二面项目深挖母题与主流模型对照",
          lessons: [
            { id: "12.1", title: "DeepSeek-V3/V4 与 Qwen3/Qwen4 架构演进对照卡", status: "outline", mins: 22 },
            { id: "12.2", title: "简历项目怎么讲清楚：离线指标、线上代价与缺失实验的诚实答法", status: "full", mins: 20, resumeCase: "rec_rankmixer", tag: "求职必看" }
          ]
        }
      ]
    }
  ]
};

window.renderSiteHeader = function(activeTab) {
  var isWb = (activeTab === "workbench" || activeTab === "resume");
  var isDark = (typeof document !== "undefined" && document.documentElement && document.documentElement.getAttribute("data-color-mode") === "dark");
  var btnLabel = isDark ? "☀️ 换成日间模式" : "🌙 夜间模式";
  return [
    '<header class="site-header">',
    '  <a class="site-brand" href="./index.html">',
    '    <span class="brand-mark">跃</span>',
    '    <span>跃维求职</span>',
    '    <span class="brand-sub" style="font-size:12.5px;font-weight:500;color:var(--muted);">Prism 课程 × 小钻求职工作台</span>',
    '  </a>',
    '  <nav class="site-nav">',
    '    <a href="./index.html" class="' + (activeTab === "home" ? "active" : "") + '">导流首页</a>',
    '    <a href="./courses.html" class="' + (activeTab === "courses" ? "active" : "") + '">Prism 课程（8 册）</a>',
    '    <a href="./workbench.html" class="' + (isWb ? "active" : "") + '">小钻求职工作台</a>',
    '  </nav>',
    '  <div class="student-status">',
    '    <button id="ywThemeToggleBtn" class="theme-toggle-btn" type="button" onclick="window.toggleYwColorMode()">' + btnLabel + '</button>',
    '    <span class="status-pill">● 已购全栈学员（全库解锁）</span>',
    '  </div>',
    '</header>'
  ].join("\n");
};
