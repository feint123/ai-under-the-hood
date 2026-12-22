# 材料二：Host ↔ View ↔ Server 双向通信 6 个核心 JSON-RPC 方法速查表

> 协议底座：**JSON-RPC 2.0 over `postMessage`** · 官方扩展标识：`io.modelcontextprotocol/ui`（SEP-1865）· 官方 SDK：`@modelcontextprotocol/ext-apps`

![Host ↔ View ↔ Server 6 个核心 JSON-RPC 方法速查卡](./mcp-apps-6-methods-card.png)

## 一、6 拍闭环速查总表

| 节拍 | 协议方法 / 关键字段 | 通信方向 | 核心作用（人话翻译） | 工程亮点 / 注意事项 |
| :--- | :--- | :--- | :--- | :--- |
| **拍 1** | `resources/read` | `Host → Server` | 按 `_meta.ui.resourceUri` 提前拉取并缓存 `ui://` 静态 HTML 模板 | MIME 必须为 `text/html;profile=mcp-app`，界面壳子与业务数据彻底分离 |
| **拍 2** | `ui/initialize` | `View ↔ Host` | 沙盒小窗打开后与宿主握手，同步深浅色主题、容器尺寸与能力集 | `app.connect()` 自动完成，让面板无缝融入聊天框外观 |
| **拍 3** | `ui/notifications/tool-input`<br>`ui/notifications/tool-result` | `Server → Host → View` | 推送工具入参与执行结果，实现模型与界面数据分流 | 精简摘要放 `content` 给模型（兼降级），大批结构化数据放 `structuredContent` 给界面画图省 Token |
| **拍 4** | `tools/call`<br>+ `visibility: ["app"]` | `View → Host → Server` | 界面内翻页、筛选、刷新时绕过 LLM 直调后端取数 | **0 Token 消耗！** 标记为仅界面可见的工具不会挤占大模型上下文 |
| **拍 5** | `ui/update-model-context` | `View → Host` | 用户在面板敲定方案后，静默把最终决策写入 AI 上下文账本 | **OWASP 防注入铁律**：只写精简干净的结构化事实，严禁塞入未净化外部原文 |
| **拍 6** | `ui/message`<br>`ui/request-display-mode` | `View → Host` | 直接向聊天流推送消息推进下一步，或申请切换 `fullscreen` 全屏操作台 | 完成「人 → 界面 → AI → 后端」完整闭环 |

---

## 二、6 拍完整时序图（Mermaid）

```mermaid
sequenceDiagram
    participant View as View (沙盒 iframe)
    participant Host as Host (聊天客户端)
    participant Server as MCP Server (后端)

    Note over Host,Server: 拍 1：预声明与拉取静态模板
    Host->>Server: resources/read (uri: "ui://sales-board/view.html")
    Server-->>Host: text/html;profile=mcp-app (缓存 HTML 模板)

    Note over View,Host: 拍 2：沙盒窗口握手初始化
    View->>Host: ui/initialize (appInfo, capabilities)
    Host-->>View: theme (light/dark), containerDimensions, hostCapabilities

    Note over Server,View: 拍 3：工具执行与结果兵分两路
    Host->>Server: tools/call (主工具)
    Server-->>Host: { content: [文本摘要], structuredContent: { 富JSON } }
    Host->>View: ui/notifications/tool-result (structuredContent)

    Note over View,Server: 拍 4：界面内 0 Token 隐身直调后端
    View->>Host: tools/call (visibility: ["app"], 如翻页/筛选)
    Host->>Server: 透传调用（完全绕过 LLM，不消耗 Token）
    Server-->>Host: 返回新分页数据
    Host-->>View: 回显更新界面

    Note over View,Host: 拍 5：决策完成后静默同步上下文
    View->>Host: ui/update-model-context (精简结构化决策事实)

    Note over View,Host: 拍 6：推进对话或切换全屏操作台
    View->>Host: ui/request-display-mode ("fullscreen") / ui/message
```

---

## 三、关键 JSON-RPC 报文与 SDK 调用对照

### 拍 1：工具声明挂接 `ui://` 模板指针
```json
{
  "name": "query_sales_board",
  "description": "查询区域销售看板并渲染交互面板",
  "_meta": {
    "ui": {
      "resourceUri": "ui://sales-board/index.html"
    }
  }
}
```

### 拍 3：结果分流（省 Token + 渐进增强）
```json
{
  "content": [
    { "type": "text", "text": "已加载华东区 2026 Q4 销售数据，共 4 条记录，总额 186 万。" }
  ],
  "structuredContent": {
    "region": "华东区",
    "items": [
      { "id": "SH-01", "city": "上海", "revenue": 780000, "growth": "+18%" },
      { "id": "HZ-02", "city": "杭州", "revenue": 540000, "growth": "+24%" }
    ]
  }
}
```

### 拍 4：声明仅界面可见的 0 Token 工具
```ts
registerAppTool(
  server,
  "filter_sales_rows",
  {
    description: "供界面内部筛选和翻页调用（不暴露给模型）",
    inputSchema: { region: z.string() },
    _meta: {
      ui: {
        resourceUri: "ui://sales-board/index.html",
        visibility: ["app"], // 关键：仅 View 可调用，绕过 LLM
      },
    },
  },
  async ({ region }) => { /* 直接查库返回 */ }
);
```

### 拍 5 & 拍 6：前端 View 静默同步决策与推进对话
```ts
// 拍 5：只同步干净的 ID 和结构化枚举，绝不透传不可信外部长文本
await app.updateModelContext({
  content: [
    {
      type: "text",
      text: JSON.stringify({ selectedRegion: "华东区", selectedIds: ["SH-01", "HZ-02"] }),
    },
  ],
});

// 拍 6：推进对话或请求全屏
await app.sendMessage({
  role: "user",
  content: [{ type: "text", text: "请基于我刚勾选的两个城市生成 Q1 扩张建议。" }],
});
await app.requestDisplayMode({ mode: "fullscreen" });
```
