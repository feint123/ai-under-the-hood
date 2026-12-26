# EP04 · AI 也要“做梦”？拆透 Anthropic 的 Agent Dreaming 长期记忆架构

> 对应 B 站视频：《AI 底层拆解》EP04（9 分 53 秒完整版）  
> 核心论文与一手来源：Anthropic Research — [*The components of agent memory*](https://www.anthropic.com/research/components-of-agent-memory)（Lance Martin, 2026-11-06）

---

## 本期配套材料导航

| 模块 | 内容 | 入口 |
| :--- | :--- | :--- |
| **01 · 四层记忆全景架构** | L1–L4 四层金字塔（含 Mermaid 架构图）、`/mnt/memory/` 纯文本设计哲学、Anthropic 四组核心实测数据表 | [01-four-layer-architecture/README.md](./01-four-layer-architecture/README.md) |
| **02 · 离线做梦与避坑清单** | Agent Dreaming 后台 5 步流水线、三大反常识翻车实验复盘（`413 vs 9`、`-0.234` 崩盘、`1.77×` 膨胀）与 4 条工程铁律 | [02-dreaming-playbook-and-antipatterns/README.md](./02-dreaming-playbook-and-antipatterns/README.md) |
| **03 · 开箱即用模板** | 可直接复制的 `MEMORY.md`（严守 ≤200 行 / 25KB 硬红线）索引模板 + 离线做梦整理 Prompt | [MEMORY.md](./03-memory-md-and-dreaming-prompt/MEMORY.md) · [dreaming_prompt.md](./03-memory-md-and-dreaming-prompt/dreaming_prompt.md) |

---

## 核心实测数据速查

| 实验 / 基准 | 对比维度 | 关键数据 | 核心结论 |
| :--- | :--- | :--- | :--- |
| **Pokémon Red · 月见山** | 离线做梦 1 次前后 | 连续 3 次跳崖 → 做梦纠错后在 **action 1,935** 抵达华蓝市 | 离线回放能自己翻出日志证伪错误笔记 |
| **Stainless 35 万份企业语料** | 128 轮离线做梦（~4.2 亿 Tokens） | 纯 Wiki **13% → 48%**；Wiki + 搜索 **54% → 61%**（纯搜索 53%），单问省 **~20,000 Tokens** | 不改模型 1 字节权重，离线提纯越用越懂业务 |
| **Pokémon Red · 10,000 步压测** | Sonnet 3.7 vs Claude Fable 5 | 225 目录 / **413 文件 → 1 徽章** vs **9 核心文件 + `global.md` → 4 徽章** | 笔记不是越多越好，精炼压缩比堆砌重要得多 |
| **CL-Bench 1.0 · 提示词干预** | 严管“只记录失败” vs 宽松目标 | 死板规矩让 Opus 5 暴跌 **`-0.234`**；Opus 5.5 自由总结 **0.655 → 0.838** | 给强模型清晰目标，不要用死规则绑死手脚 |
| **Harvey LAB · 法律基准** | 跨文档 vs 单文档检索 | 跨文档 **73% → 87%**；单文档无优势且 Wiki 膨胀至原文档 **`1.77×`** | 长期记忆只对高频复用与跨文档脉络有复利 |

---

## 本地目录推荐落地结构

```text
/mnt/memory/
├── MEMORY.md                 # L4 常驻总索引（硬红线：≤ 200 行 或 ≤ 25 KB）
├── transcripts/              # L1 原始对话与工具日志（*.jsonl，平时不加载，仅溯源）
├── notes/                    # L2 白天随手记的零散经验卡片（*.md）
└── wiki/                     # L3 夜间做梦提纯后的结构化知识网（按模块互联）
    ├── architecture.md
    ├── conventions.md
    └── pitfalls.md
```
