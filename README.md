# AI 底层拆解 · 视频配套资源仓库 (`ai-under-the-hood`)

> 拒绝玄学和概念炒作。本仓库用于归档 B 站系列科普视频 **《AI 底层拆解》** 每期结尾分享的高清架构图、协议速查表、安全避坑 Checklist 与国内可跑通的最小实战 Demo。

## 合集目录（持续更新）

| 期数 | 主题 | 核心分享材料 | 目录入口 |
| :--- | :--- | :--- | :--- |
| **EP01** | **MCP Apps (SEP-1865)**：从「只吐文字」到「弹出交互 App」 | 1. 三层分工高清架构图<br>2. 双向通信 6 个核心 JSON-RPC 方法速查表<br>3. 国内可跑通最小 Demo 骨架 & 安全避坑 Checklist | [episodes/ep01-mcp-apps](./episodes/ep01-mcp-apps/) |
| **EP02** | **Harness Engineering**：同模型从 Top 30 飙进 Top 5 的底层架构 | 1. Model / MCP / Skill / Harness 全景关系高清图<br>2. 工业级 Harness 5 大组件与避坑速查表<br>3. 高分 `AGENTS.md` 极简瘦身模板 & 确定性门禁脚本 | [episodes/ep02-harness-engineering](./episodes/ep02-harness-engineering/) |
| **EP03** | **AI 失忆与四层上下文压缩**：从 Context Rot 到 10 倍省钱的 KV-Cache | 1. 4 层压缩 + 3 层记忆 + 子代理隔离全景架构图<br>2. KV-Cache 10 倍省钱避坑自查 Checklist<br>3. 可直接复制的 `progress.md` 跨会话防失忆模板 | [episodes/ep03-context-compaction](./episodes/ep03-context-compaction/) |
| **EP04** | **AI 也要“做梦”？拆透 Anthropic 的 Agent Dreaming 长期记忆架构** | 1. L1–L4 四层长期记忆全景架构图与 4 组实测基准表<br>2. 离线做梦 5 步流水线与 3 大反常识翻车避坑清单<br>3. ≤200 行 `MEMORY.md` 索引模板 & 离线做梦整理 Prompt | [episodes/ep04-agent-dreaming](./episodes/ep04-agent-dreaming/) |

## 仓库结构规范

每期视频对应 `episodes/epXX-<slug>/` 独立目录，按视频结尾承诺的资料清单分模块存放，方便直接浏览、收藏或克隆本地运行：

```text
ai-under-the-hood/
├── README.md
├── LICENSE
└── episodes/
    ├── ep01-mcp-apps/
    │   ├── README.md                        # 本期总览与快速导航
    │   ├── 01-architecture-blueprint/       # 高清三层架构图 + 分工详解
    │   ├── 02-jsonrpc-cheatsheet/           # 6 个核心 JSON-RPC 方法速查卡 + 报文示例
    │   └── 03-minimal-demo-and-checklist/   # 可运行最小 Demo + 国内上手路线 + 安全 Checklist
    ├── ep02-harness-engineering/
    │   ├── README.md                        # 本期总览与快速导航
    │   ├── 01-panoramic-architecture/       # 全景关系高清图 + 分层详解 + Mermaid 源码
    │   ├── 02-five-components-cheatsheet/   # 5 大组件高清速查卡 + 避坑与减法实测
    │   └── 03-minimal-agents-md-template/   # 极简 AGENTS.md 模板 + 可运行 gate.py 门禁脚本
    ├── ep03-context-compaction/
    │   ├── README.md                        # 本期总览与快速导航
    │   ├── 01-panoramic-architecture/       # 4 层压缩 + 3 层记忆 + 子代理全景架构图与基准数据
    │   ├── 02-kvcache-cheatsheet/           # KV-Cache 10 倍省钱避坑自查 Checklist
    │   └── 03-progress-template/            # 可直接复制的 progress.md 跨会话防失忆模板
    └── ep04-agent-dreaming/
        ├── README.md                              # 本期总览与核心实测数据速查
        ├── 01-four-layer-architecture/            # L1-L4 四层记忆金字塔（Mermaid + 分层详解）
        ├── 02-dreaming-playbook-and-antipatterns/ # 离线做梦 5 步流水线 + 3 大反常识翻车避坑表
        └── 03-memory-md-and-dreaming-prompt/      # ≤200 行 MEMORY.md 模板 + 离线做梦 Prompt
```

## 开源协议

本仓库所有文档、架构图与示例代码采用 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 并在标注出处的前提下二次使用。
