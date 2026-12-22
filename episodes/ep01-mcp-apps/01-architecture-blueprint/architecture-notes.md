# 材料一：MCP / Agent Skill / MCP Apps 三层分工架构详解

> **12 字心智口诀**：`MCP 连能力 · Skill 管流程 · MCP Apps 管交互`

![MCP / Agent Skill / MCP Apps 三层分工架构图](./mcp-apps-3-layer-architecture.png)

## 一、三层角色对照表

| 层级 | 名称 | 一句话定位 | 面向对象 | 核心载体 / 协议 | 解决什么问题 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **顶层 (L3)** | **MCP Apps** | 人看到的「操作台 / 显示屏」 | **人类用户** | `ui://` HTML、sandboxed iframe、JSON-RPC over `postMessage` | 解决纯文本交互的「切屏断层」，支持图表钻取、表单联动与 0 Token 面板操作 |
| **中层 (L2)** | **Agent Skill** | AI 看的「SOP 说明书 / 作业套路」 | **大模型 / Agent** | `SKILL.md`、工作流步骤、前置校验规则、领域经验 | 解决模型做事不稳定、缺领域套路的问题，规范调用顺序与兜底逻辑 |
| **底层 (L1)** | **MCP** | AI 干活的「手、脚与数据线」 | **外部系统与工具** | `Tools`、`Resources`、`Prompts`（标准 MCP 协议） | 解决 AI 与数据库、本地文件、SaaS API 连接割裂的问题 |

## 二、最容易混淆的 3 个关键认知

1. **MCP Apps 不是替代 MCP，而是建立在 MCP 之上的官方 UI 扩展（SEP-1865）**
   你原本写好的 MCP Server 工具逻辑完全不需要推翻重写，只需在工具定义中多挂一个 `_meta.ui.resourceUri` 指针（指向 `ui://...` 静态 HTML 资源）即可升级为交互面板。
2. **渐进增强（Progressive Enhancement）是硬设计原则**
   同一个 MCP Tool 同时返回 `content`（给模型看、兼做纯文本降级）和 `structuredContent`（给前端界面画图）。宿主支持 MCP Apps 就弹出操作台；宿主是纯终端或暂不支持 UI，就自动退回纯文本摘要，一套后端代码通吃所有客户端。
3. **三层如何协同闭环**
   - 底层 **MCP** 负责把数据安全读写回来；
   - 中层 **Agent Skill** 决定按什么流程调工具、怎么校验；
   - 顶层 **MCP Apps** 把结构化结果渲染成人手可点的面板，并将人类敲定的最终决策通过 `ui/update-model-context` 静默写回模型上下文。

## 三、Mermaid 架构源码（可直接复制到笔记软件）

```mermaid
flowchart TB
    subgraph L3["LAYER 03 · MCP Apps（人看的操作台）"]
        UI["ui:// HTML 交互面板<br/>图表筛选 / 联动表单 / 审批流"]
    end

    subgraph L2["LAYER 02 · Agent Skill（AI 看的 SOP 说明书）"]
        SKILL["SKILL.md 工作流规范<br/>步骤编排 · 校验规则 · 领域经验"]
    end

    subgraph L1["LAYER 01 · MCP（AI 的手、脚与数据线）"]
        MCP["Tools / Resources / Prompts<br/>数据库 · 本地文件 · SaaS API"]
    end

    UI -- "ui/update-model-context<br/>静默同步最终决策" --> SKILL
    SKILL -- "structuredContent<br/>富数据驱动渲染" --> UI
    SKILL -- "tools/call & resources/read" --> MCP
    MCP -- "content 文本摘要（支持优雅降级）" --> SKILL
```
