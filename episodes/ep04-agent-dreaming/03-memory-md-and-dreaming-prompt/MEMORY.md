# MEMORY.md — L4 常驻注入总索引模板

> **硬红线**：本文件每次新会话都会自动加载进系统上下文，严禁超过 **200 行** 或 **25 KB**。  
> **使用原则**：只放“最高频铁律”与“指向 `wiki/` 的目录指针”，绝不粘贴大段报错日志或临时过程。

---

## 1. 全局不可违背铁律（High-Frequency Invariants）

- **时间与时区**：所有后端接口、数据库字段与定时任务一律使用 **UTC**；仅在前端展示层转换为用户本地时区。
- **鉴权与重试**：遇到 `429 Rate Limit` 采用指数退避（最多重试 2 次），严禁死循环阻塞主线程。
- **变更验证**：修改核心业务逻辑后，必须先跑通最小单测再提交，不凭记忆假设接口签名。

## 2. 项目知识地图指针（Wiki Index）

> 需要具体细节时，用 `grep` 或 `read` 按需查阅对应页面，不要凭猜测作答：

- `wiki/architecture.md` — 核心模块划分、数据流向与关键依赖版本
- `wiki/conventions.md` — 命名规范、目录约定、PR / Commit 格式要求
- `wiki/pitfalls.md` — 历史线上踩坑复盘与已证伪的错误方案（防重踩）
- `wiki/deployments.md` — 本地构建命令、环境变量清单与常见环境报错解法

## 3. 当前活跃上下文（Active Focus · 完成后即删）

- **进行中任务**：`<填写当前跨多天推进的核心需求>`
- **已知阻塞项**：`<填写外部依赖或待确认边界>`

---

*Last consolidated by Agent Dreaming: YYYY-MM-DD | Git review recommended before merging major rewrites.*
