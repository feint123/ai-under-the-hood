# AI 底层拆解 · 视频配套资源仓库 (`ai-under-the-hood`)

> 拒绝玄学和概念炒作。本仓库用于归档 B 站系列科普视频 **《AI 底层拆解》** 每期结尾分享的高清架构图、协议速查表、安全避坑 Checklist 与国内可跑通的最小实战 Demo。

## 合集目录（持续更新）

| 期数 | 主题 | 核心分享材料 | 目录入口 |
| :--- | :--- | :--- | :--- |
| **EP01** | **MCP Apps (SEP-1865)**：从「只吐文字」到「弹出交互 App」 | 1. 三层分工高清架构图<br>2. 双向通信 6 个核心 JSON-RPC 方法速查表<br>3. 国内可跑通最小 Demo 骨架 & 安全避坑 Checklist | [episodes/ep01-mcp-apps](./episodes/ep01-mcp-apps/) |
| **EP02** | **Harness Engineering**（筹备中） | 即将上线 | — |

## 仓库结构规范

每期视频对应 `episodes/epXX-<slug>/` 独立目录，按视频结尾承诺的资料清单分模块存放，方便直接浏览、收藏或克隆本地运行：

```text
ai-under-the-hood/
├── README.md
├── LICENSE
└── episodes/
    └── ep01-mcp-apps/
        ├── README.md                        # 本期总览与快速导航
        ├── 01-architecture-blueprint/       # 高清三层架构图 + 分工详解
        ├── 02-jsonrpc-cheatsheet/           # 6 个核心 JSON-RPC 方法速查卡 + 报文示例
        └── 03-minimal-demo-and-checklist/   # 可运行最小 Demo + 国内上手路线 + 安全 Checklist
```

## 开源协议

本仓库所有文档、架构图与示例代码采用 [MIT License](./LICENSE) 开源，欢迎 Star、Fork 并在标注出处的前提下二次使用。
