# Project Progress & Anti-Amnesia Handoff (`progress.md`)

> 用法：将本文件放在项目根目录（或 `.agent/progress.md`）。在每次长对话接近 15–20 轮、准备执行 `/compact` 或 `/clear` 新开会话前，要求 AI 按以下 4 个固定槽位更新本文件。新会话开局仅需让 AI 读取本文件，即可在极低 Token 占用下 100% 满血接力。

---

## 1. 核心目标（Current Objective）
- **当前任务**：[一句话描述本次要交付的唯一核心目标]
- **验收标准**：[可验证的完成条件，例如单测命令、接口返回格式、页面渲染要求]

## 2. 不可违背的架构决策与硬红线（Architectural Decisions & Constraints）
- [硬红线 1，例如：严禁使用 eval()，所有接口统一返回 `{ code, data, message }` JSON]
- [硬红线 2，例如：数据库查询必须走连接池 `db/pool.ts`，禁止新建裸连接]
- [已否决方案]：[简要记录试过但放弃的路线，防止新会话重复踩坑]

## 3. 已改动文件与当前状态（Modified Files & Status）
| 文件路径 | 改动摘要 | 验证状态 |
| :--- | :--- | :--- |
| `src/example/service.ts` | 修复超时重试逻辑，接入连接池 | 已通过单测 |
| `src/example/handler.ts` | 统一错误响应结构 | 待联调 |

## 4. 下一步精确动作与未解风险（Next Actions & Open Issues）
1. [下一步动作 1：明确到具体文件与函数]
2. [下一步动作 2：需要跑的验证命令]
- **当前阻塞/待确认项**：[若有则写明，无则填“无”]
