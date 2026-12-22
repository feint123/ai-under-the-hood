# MCP Apps 安全避坑 Checklist（生产上线前必查）

> 核心原则：**强制沙盒隔离 + 声明式白名单 + 宿主中继审计 + 严防间接提示词注入**。

## 1. 沙盒与 CSP（Content Security Policy）护栏
- [ ] **显式声明 `_meta.ui.csp` 白名单**：只放行必要的 `connectDomains` 与 `resourceDomains`，绝不配置宽泛通配符。
- [ ] **禁用危险插件与内联越权**：保持默认 `object-src 'none'`，不依赖父页面 Cookie、`localStorage` 或 DOM 穿透。
- [ ] **UI 模板静态单文件化**：使用 `vite-plugin-singlefile` 等工具将 JS/CSS 内联打包进 `ui://` 资源，减少运行时外部 CDN 供应链风险，方便宿主在连接阶段进行静态代码审计。

## 2. 防范间接提示词注入（OWASP LLM 铁律）
- [ ] **严禁把未净化的外部脏文本塞进 `ui/update-model-context`**：不要把网页抓取原文、用户评论、第三方工单正文原样写入模型上下文。
- [ ] **只同步结构化、枚举化的最小事实**：例如 `{ "selectedIds": ["SH-01", "HZ-02"], "region": "华东区" }`，对所有自由输入字段做长度限制与字符清洗。
- [ ] **前端展示层同样防 XSS**：渲染 `structuredContent` 时优先使用 `textContent` 或安全的模板转义，不要对不可信数据直接 `innerHTML`。

## 3. 工具可见性与权限最小化
- [ ] **高频 UI 辅助操作标记 `visibility: ["app"]`**：翻页、排序、筛选、下拉联动等只给前端调用的工具，不要暴露给模型，既省 Token 又减少模型误调风险。
- [ ] **高危写操作必须经宿主确认或后端鉴权**：删除、付款、发布等动作不能仅凭前端按钮状态放行，MCP Server 端必须独立做参数校验与权限检查。

## 4. 渐进增强（Progressive Enhancement）兼容性检查
- [ ] **所有带 UI 的工具必须同时返回可读的 `content` 文本摘要**：确保在纯终端客户端或不支持 MCP Apps 的宿主中，用户依然能拿到核心信息并继续对话。
- [ ] **前端适配深浅色主题与容器尺寸**：响应 `ui/initialize` 下发的主题和高度变化，避免在窄聊天窗口中出现横向滚动条或按钮遮挡。
