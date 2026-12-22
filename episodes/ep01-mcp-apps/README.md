# EP01 · MCP Apps (SEP-1865) 配套分享材料

本目录整理了《AI 底层拆解》第 1 期 **MCP Apps** 视频结尾承诺分享的全部 **3 份核心材料**，直接点击下方链接即可查看、保存高清图或运行最小 Demo。

## 本期 3 份材料一览

### 1. MCP / Agent Skill / MCP Apps 高清三层分工架构图
- 高清大图（2400×1350 Retina PNG，瑞士几何亮色风）：[mcp-apps-3-layer-architecture.png](./01-architecture-blueprint/mcp-apps-3-layer-architecture.png)
- 三层分工详解、12 字心智口诀与 Mermaid 源码：[architecture-notes.md](./01-architecture-blueprint/architecture-notes.md)

![MCP / Agent Skill / MCP Apps 三层分工架构图](./01-architecture-blueprint/mcp-apps-3-layer-architecture.png)

---

### 2. Host ↔ View ↔ Server 双向通信 6 个核心 JSON-RPC 方法速查表
- 高清一图流速查卡（2400×1560 Retina PNG）：[mcp-apps-6-methods-card.png](./02-jsonrpc-cheatsheet/mcp-apps-6-methods-card.png)
- 完整文字速查表 + 6 拍时序图 + JSON-RPC 报文示例：[mcp-apps-6-methods-cheatsheet.md](./02-jsonrpc-cheatsheet/mcp-apps-6-methods-cheatsheet.md)

![Host ↔ View ↔ Server 6 个核心 JSON-RPC 方法速查卡](./02-jsonrpc-cheatsheet/mcp-apps-6-methods-card.png)

---

### 3. 国内可跑通的最小 Demo 起步清单 & 安全避坑 Checklist
- 国内零海外订阅 5 分钟尝鲜指南 + 目录结构说明：[README.md](./03-minimal-demo-and-checklist/README.md)
- 生产级安全避坑 Checklist（CSP 沙盒 + OWASP LLM 防注入 + 渐进增强）：[security-checklist.md](./03-minimal-demo-and-checklist/security-checklist.md)
- 完整可运行最小骨架代码（`@modelcontextprotocol/ext-apps`）：[demo-app/](./03-minimal-demo-and-checklist/demo-app/)

## 参考规范与官方仓库
- MCP Apps 官方扩展规范（SEP-1865 / `io.modelcontextprotocol/ui`）：[modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)
- MCP TypeScript SDK：[modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)
