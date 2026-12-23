# EP02 · Harness Engineering 配套分享材料

本目录整理了《AI 底层拆解》第 2 期 **Harness Engineering** 视频结尾承诺分享的全部 **3 份核心材料**，直接点击下方链接即可查看、保存高清图或复制模板到本地项目使用。

## 本期 3 份材料一览

### 1. Model / MCP / Skill / MCP Apps / Harness 全景关系高清图
- 高清大图（2400×1350 Retina PNG，瑞士几何亮色风）：[harness-panoramic-architecture.png](./01-panoramic-architecture/harness-panoramic-architecture.png)
- 四层归位详解、2023→2026 三代范式演进与 Mermaid 源码：[architecture-notes.md](./01-panoramic-architecture/architecture-notes.md)

![Model / MCP / Skill / MCP Apps / Harness 全景关系高清图](./01-panoramic-architecture/harness-panoramic-architecture.png)

---

### 2. 工业级 Harness 5 大组件与避坑速查表
- 高清一图流速查卡（2400×1560 Retina PNG）：[harness-5-components-card.png](./02-five-components-cheatsheet/harness-5-components-card.png)
- 完整 5 大组件速查表、30B vs 550B 减法实测与 4 条立刻能抄的落地清单：[harness-5-components-cheatsheet.md](./02-five-components-cheatsheet/harness-5-components-cheatsheet.md)

![工业级 Harness 5 大组件与避坑速查卡](./02-five-components-cheatsheet/harness-5-components-card.png)

---

### 3. 高分 `AGENTS.md` 极简瘦身模板（含可运行确定性门禁脚本）
- 瘦身前后对比、30 秒接入步骤与模型升级瘦身 Checklist：[README.md](./03-minimal-agents-md-template/README.md)
- 开箱即用的极简 `AGENTS.md` 模板（严格 ≤ 2,000 字符）：[AGENTS.md](./03-minimal-agents-md-template/AGENTS.md)
- 可直接运行的确定性后向校验门禁脚本（自动检查字符预算 + 串联 Lint/单测）：[scripts/gate.py](./03-minimal-agents-md-template/scripts/gate.py)

## 参考资料与数据溯源
- Mitchell Hashimoto (2026-02-05)：《My AI Adoption Journey》Step 5 — *"Engineer the Harness"*
- OpenAI (2026-02-11)：《Harness engineering: leveraging Codex in an agent-first world》
- LangChain (2026-02-17)：Terminal-Bench 2.0 同模型 Harness 对照实验（`gpt-5.2-codex`：`52.8%` → `66.5%`）
- Martin Fowler / Birgitta Böckeler (2026-02)：《Harness Engineering》（Guides & Sensors 分类）
- Anthropic (2026)：长程 Agent Harness 工程实践（*"What can I stop doing?"*）
- Fan et al. (2026)：30B vs 550B 模型 Harness 消融实测；2026-07 论文《Lost in Context Compaction》
