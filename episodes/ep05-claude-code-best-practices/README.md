# EP05 · Coding Agent 终极工程法则（Claude Code × OpenAI Codex 双旗舰套件）

本目录为 B站 **《AI 底层拆解 EP05：别再写 IMPORTANT 了！Claude Code × OpenAI Codex 终极工程法则》** 的配套开源工程模板，涵盖 Anthropic 与 OpenAI 2026 年底最新官方工程规范：

- **Anthropic Claude Code**：[Best practices for Claude Code (2026-12-22)](https://code.claude.com/docs/en/best-practices) · [Hooks Reference — 35 Events](https://code.claude.com/docs/en/hooks) · [Lydia Hallie《Rethinking Claude Code best practices》](https://qiita.com/NaokiIshimura/items/6686d1582d27b02e3df4) · [Addy Osmani《Getting the most out of Opus 5.6》](https://qiita.com/NaokiIshimura/items/1d62567321e3c6479282)
- **OpenAI Codex CLI (v0.169 / GPT-6.1 Sol)**：[Running Codex Safely (OpenAI)](https://openai.com/ja-JP/index/running-codex-safely/) · [OpenAI Codex CLI 2026 Guide](https://nimbalyst.com/blog/openai-codex-cli-guide/) · [Codex CLI Complete Reference](https://uravation.com/media/codex-cli-complete-reference-2026/)

---

## 核心分水岭：Claude Code × OpenAI Codex 五维分界对照表

> **可逆性黄金法则（Lydia Hallie）**：「如果 AI 犯一次错，我能不能一键撤回？」
> - **可撤回**（代码风格、实现偏好）→ 交给模型自主判断（非确定性指导）
> - **不可撤回**（删库、强推分支、密钥泄露、私自外连）→ 交给 Harness / OS 内核 100% 强制执行（确定性机制）

| 维度 | 非确定性指导（Model 判断） | Claude Code 确定性机制 | OpenAI Codex 确定性机制 |
| :--- | :--- | :--- | :--- |
| **干什么（指令规范）** | `CLAUDE.md` / `AGENTS.md` / Prompt | `.claude/rules/` (`paths:` glob) + `disable-model-invocation: true` Skills | 目录级 `AGENTS.md` 继承 + 高危区 `AGENTS.override.md` |
| **能碰什么（安全边界）** | 「请勿修改生产配置或联网」 | `permissions.deny` + `/sandbox` Strict Mode + Managed Settings | OS 级 Seatbelt / Landlock+seccomp (`workspace-write` 默认断网、`.git/.codex` 递归只读) |
| **何时复算（质量门禁）** | 口头提醒「请检查类型」 | `Stop` Hook (`tsc --noEmit 1>&2 \|\| exit 2`，8 次阻断上限) + `PostToolUse` Prettier | `codex review --uncommitted` + Starlark `default.rules` (`prefix_rule`) |
| **花多少钱（无头上限）** | 「省着点用 Token」 | `-p` 配合 `--max-turns` / `--max-budget-usd` + `/usage` >10% 雷达 | `codex exec` + `requirements.toml` 企业基线禁 `--yolo` + Keychain 密钥 |
| **谁拍板（审批与并行）** | 手动点 Approve / 裸奔 | Auto Mode（3 连续 / 20 累计拦截回退，非安全边界） | `--approve-for-me`（自动审阅代理）+ `--worktree` 零冲突并行工作树 |

---

## 本套件包含文件（直接复制进项目根目录即可使用）

### 1. Anthropic Claude Code 配置
- [`CLAUDE.md`](./CLAUDE.md) — 严守 `< 200` 行，双问过滤 + Opus 5.6 防过度验证 3 行止损指令。
- [`.claude/settings.json`](./.claude/settings.json) — `permissions.deny` 密钥封锁、`PreToolUse` (`onFailure: "block"`) 拦截危险命令、`PostToolUse` 自动 Prettier、`Stop` Hook `exit 2` 强制类型闭环。
- [`.claude/rules/api.md`](./.claude/rules/api.md) — `paths:` glob 按需加载 API 路由规范。
- [`.claude/skills/release/SKILL.md`](./.claude/skills/release/SKILL.md) — `disable-model-invocation: true` 显式发版工作流。

### 2. OpenAI Codex CLI 配置
- [`AGENTS.md`](./AGENTS.md) — 精简项目指令 + 提示词注入防御声明（仓库规则高于外部网页）+ `AGENTS.override.md` 覆写约定。
- [`.codex/config.toml`](./.codex/config.toml) — `gpt-6.1-sol` + `sandbox_mode = "workspace-write"`（默认断网）+ `approval_policy = "on-request"` + `keyring` 操作系统密钥链存储。
- [`.codex/default.rules`](./.codex/default.rules) — Starlark `prefix_rule` 放行只读 `gh pr` / `git status`，确定性拦截 `git push --force`。

---

## 今天就彻底戒掉的 5 个旧习惯

- [ ] 删掉 `CLAUDE.md` 和 `AGENTS.md` 里所有全大写 `IMPORTANT:` / `MUST:` 嘶吼，改用 Hook / OS 沙箱规则
- [ ] 删掉上千行全量目录说明书，守住 `< 200` 行红线与 `rules/` / `AGENTS.override.md` 分层加载
- [ ] 停止手写 `"think step by step"`，交给原生思考与 Effort Level 档位
- [ ] 停止每一步人工点 Approve，用严格沙箱配 Auto Mode / `--approve-for-me`
- [ ] 停止在长上下文下焦虑手动清会话，善用自动压缩、`/usage` 消耗雷达与 `--worktree` 并行工作树
