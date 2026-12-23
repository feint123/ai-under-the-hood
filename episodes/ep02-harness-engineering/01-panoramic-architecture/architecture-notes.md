# EP02 · Model / MCP / Skill / MCP Apps / Harness 全景关系架构详解

> 一句话心智口诀：**MCP 给手脚 · Skill 给套路 · Harness 管生死与兜底**

![Model / MCP / Skill / MCP Apps / Harness 全景关系高清图](./harness-panoramic-architecture.png)

---

## 一、为什么同一个大模型，表现能差 10 倍？

2026 年 2 月，LangChain 公布了一项经典的对照实验（Terminal-Bench 2.0）：

- **模型权重 0 改动**：全程固定同一个 `gpt-5.2-codex`
- **仅优化外围 Harness**：加入出口校验闸门、启动目录映射、死循环检测与时间预算提醒
- **结果**：得分从 **52.8%（Top 30）** 跃升至 **66.5%（Top 5）**，净增 **+13.7 个百分点**

这印证了 LangChain 总结的核心公式：

$$\text{Agent} = \text{Model} + \text{Harness}$$

> 只要不是大模型权重本身，包在它外面的所有执行循环、上下文策略、工具编排、校验脚本与隔离环境，全都是 **Harness（马具与赛道）**。裸大模型就像一台放在工作台上的超级发动机，马力再大也只能原地空转；套上方向盘、刹车、仪表盘与护栏，才能真正上路把活稳定干完。

---

## 二、三年三级跳：从 Prompt 到 Harness 的范式演进

| 阶段 | 核心关注点 | 解决什么问题 | 典型产物 |
| :--- | :--- | :--- | :--- |
| **2023 · Prompt Engineering** | 单次把一句话写好 | 提升单轮回答质量 | System Prompt、Few-shot 模板 |
| **2025 · Context Engineering** | 每次推理喂对上下文 | 解决幻觉、缺资料、窗口噪音 | RAG、上下文裁剪、文件指针卸载 |
| **2026 · Harness Engineering** | 设计整套循环、约束与反馈环境 | 解决长程任务翻车、假装完成、权限失控 | 循环哨兵、`AGENTS.md`、确定性门禁、沙盒护栏 |

关键里程碑：
- **2026-02-05**：Terraform 创始人 Mitchell Hashimoto 在《My AI Adoption Journey》Step 5 提出 **"Engineer the Harness"** —— 每次 Agent 犯错，不要只骂它重来，而是花时间改造环境防止同类错误复发。
- **2026-02-11**：OpenAI 发布《Harness engineering: leveraging Codex in an agent-first world》（5 个月约百万行零手写代码实践），明确工程师的核心工作已转向设计环境、明确意图与构建反馈闭环。

---

## 三、承接 EP01：四层组件彻底归位

看过第 1 期 **MCP Apps** 后，把今天的主角 **Harness** 放进同一张全景图，边界一目了然：

| 层级 / 模块 | 形象隐喻 | 核心职责 | 典型载体 | 离开它会出现什么问题？ |
| :--- | :--- | :--- | :--- | :--- |
| **LLM Model** | 大脑 | 思考、推理、预测下一个 Token | Claude / GPT / Gemini 等基座模型 | 没有推理核心 |
| **MCP + MCP Apps** | 手脚 + 交互屏幕 | 连接外部数据库/API，并向人类投递交互操作台 | Tools / Resources / `ui://` iframe | AI 只能“纸上谈兵”，无法读写外部系统或让人直观交互 |
| **Agent Skill** | 岗位 SOP 手册 | 沉淀领域经验、步骤拆解与标准作业流程 | `SKILL.md` / 工作流规范 | AI 知道能调工具，但不懂行业最佳实践与标准步骤 |
| **Agent Harness** | 总控底盘与流水线 | 把大脑、手脚、屏幕、手册串成闭环，管循环、压缩、校验、沙盒与兜底 | Claude Code / Codex / Cursor 等运行时系统 | 再强的模型也只是聊天框里的“嘴强王者”，长任务一跑就翻车或“假装完成” |

---

## 四、Mermaid 源码（可复制到 Notion / Obsidian / GitHub 直接二次编辑）

```mermaid
flowchart TB
    subgraph HARNESS["Agent Harness（总控底盘与流水线：管生死与兜底）"]
        direction TB
        G["前向引导 Guides<br/>目录地图 · AGENTS.md · 工具瘦身(≤20)"]
        L["执行循环 + 上下文管理<br/>死循环哨兵 · 预算闹钟 · 抗 Context Rot"]

        subgraph CORE["核心能力协作区"]
            direction LR
            MCP["MCP + MCP Apps<br/>手脚与交互屏幕"]
            LLM["LLM Model<br/>大脑（推理核）"]
            SKILL["Agent Skill<br/>岗位 SOP 手册"]
            MCP <--> LLM
            LLM <--> SKILL
        end

        S["后向校验闸门 Sensors<br/>编译 · Linter · 自动化单测（全绿才放行）"]
        B["沙盒与权限护栏 Sandbox<br/>容器隔离 · 高危操作人类审批"]

        G --> L --> CORE --> S
        S -- "校验失败：真实报错打回自修" --> L
        CORE <--> B
    end
```
