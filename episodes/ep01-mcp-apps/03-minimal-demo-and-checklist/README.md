# 材料三：国内可跑通的最小 Demo 起步清单 & 安全避坑指南

> 零海外订阅即可在本地完整跑通：支持 **VS Code (GitHub Copilot)**、**Cursor**、开源客户端 **Goose**，以及本地调试器 **MCPJam / MCP Inspector**。

## 一、国内零门槛客户端支持速查（2026）

| 客户端 / 调试器 | 支持程度 | 适用场景 | 国内上手门槛 |
| :--- | :--- | :--- | :--- |
| **VS Code (GitHub Copilot)** | 完整支持 | 编辑器内直接弹出交互面板 | 低（原生支持，开发调试首选） |
| **Cursor** | 完整支持 | AI 编程工作流内嵌面板 | 低（开发者高频环境） |
| **Goose（开源客户端）** | 完整支持 | 免费开源桌面客户端，可接国内/本地模型 | 极低（无需 Claude / ChatGPT 订阅） |
| **MCPJam** | 完整支持 | 本地 MCP Apps 沙盒测试与协议抓包 | 极低（纯本地运行） |
| **MCP Inspector** | 部分支持 | 官方调试器，快速验证 Tools / `ui://` Resources | 极低（`npx` 一键启动） |
| **Claude (Web/Desktop) / ChatGPT** | 完整支持 | 生产级对话式 App 体验 | 需对应账号订阅 |

> 提示：各客户端对扩展能力（如 `fullscreen`、CSP 策略）的支持细节会随版本迭代微调，上线生产前请对照目标客户端的官方文档核对。

---

## 二、最小 Demo 目录结构

本目录下的 [`demo-app/`](./demo-app/) 是一个完整的、可直接安装的最小 MCP App 骨架，演示了视频里讲到的全部核心机制：

```text
demo-app/
├── package.json         # 依赖 @modelcontextprotocol/sdk 与 @modelcontextprotocol/ext-apps
├── tsconfig.json        # TypeScript 编译配置
├── vite.config.ts       # 将前端 HTML/TS 打包成单文件 dist/view.html 供 ui:// 下发
├── index.html           # 瑞士风极简销售看板视图入口
├── src/
│   └── app.ts           # 前端 View：new App() → ontoolresult → callServerTool (0 Token) → updateModelContext
└── server.ts            # 后端 Server：registerAppTool (含 visibility: ["app"]) + registerAppResource + 优雅降级
```

---

## 三、5 分钟本地跑通步骤

### 1. 安装依赖并构建前端单文件模板
```bash
cd episodes/ep01-mcp-apps/03-minimal-demo-and-checklist/demo-app
npm install
npm run build:ui
```
构建完成后会生成 `dist/index.html`，`server.ts` 会将其注册为 `ui://sales-board/view.html`（MIME：`text/html;profile=mcp-app`）。

### 2. 用官方 MCP Inspector 本地验通
```bash
npx @modelcontextprotocol/inspector npx tsx server.ts
```
在打开的调试界面中：
1. 调用 **`query_sales_board`** 工具 → 检查返回的 `content`（纯文本降级摘要）与 `structuredContent`（前端渲染数据）。
2. 查看 Resources 中的 **`ui://sales-board/view.html`** → 确认 MIME 类型为 `text/html;profile=mcp-app`。

### 3. 接入支持 MCP Apps 的客户端（VS Code / Cursor / Goose / MCPJam）
在客户端的 MCP 配置文件中添加本地 Stdio Server：
```json
{
  "mcpServers": {
    "ep01-sales-board": {
      "command": "npx",
      "args": ["tsx", "/你的绝对路径/episodes/ep01-mcp-apps/03-minimal-demo-and-checklist/demo-app/server.ts"]
    }
  }
}
```
在聊天框里输入：`帮我打开区域销售看板`，即可体验：
- 聊天框内直接弹出可筛选的交互面板；
- 点击区域标签触发 **`visibility: ["app"]`** 后台工具，**0 Token** 刷新数据；
- 勾选目标城市点击「同步给 AI」，通过 **`ui/update-model-context`** 静默写入结构化决策，再由 AI 直接输出分析建议。

---

## 四、生产级安全避坑 Checklist

上线前务必逐项核对完整的安全清单：[security-checklist.md](./security-checklist.md)（涵盖 CSP 沙盒白名单、OWASP LLM 提示词注入防御、权限最小化与渐进增强降级验证）。
