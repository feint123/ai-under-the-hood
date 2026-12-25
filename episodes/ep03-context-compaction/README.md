# EP03: AI 失忆与 2026 四层上下文压缩架构 (Context Compaction)

> 配套视频：《AI 底层拆解》EP03 — 100 万窗口还是失忆？拆解 2026 顶级 AI 的四层记忆压缩架构（2026 年 12 月更新版）

## 1. 为什么 100 万窗口依然会失忆（Context Rot）

即使 2026 年底主流模型已全面提供 1M Token 标称窗口，实测与生产经验均表明“长上下文不等于有效长推理”：

- **真实生产故障**：编程智能体在第 1 轮明确同意“只在功能分支开发”，经过 45 轮 grep、diff 与报错日志冲刷后，直接执行 `git push origin main`。
- **LongMemEval（Chroma）**：同一道题、答案一字不差地存在，对比精简上下文（约 300 Tokens）与完整历史（约 113,000 Tokens），所有主流模型家族在长历史下的准确率均显著下滑。
- **NoLiMa 基准**：在无字面匹配条件下，13 个主流模型中有 11 个在 32K Token 处性能跌破基线的 50%。
- **干扰项悖论（Chroma 18-Model Study）**：仅注入 1 条似是而非的干扰信息，准确率即明显跳水；注入 4 条时退化进一步放大。
- **底层原因**：把海量无关日志塞进窗口，迫使模型同时承担“大海捞针检索”和“深度逻辑推理”两项高负荷任务，注意力权重被严重稀释。

---

## 2. 2026 工业级四层上下文压缩架构

| 层级 | 名称 | 触发机制 | 核心动作 | 典型开销 |
| :--- | :--- | :--- | :--- | :--- |
| Layer 1 | 微压缩与原生 Context Editing | 默认约 100K Token 阈值或每轮请求前 | 纯规则清空早期工具返回日志，仅保留最近 3 次完整输出 | 0 ms 模型推理（注意：改写历史前缀会影响缓存） |
| Layer 2 | 服务端自动压缩 | 窗口负载达 95% 或 150K Token 阈值 | 将前文探索浓缩为结构化摘要块（决策、改动文件、待办）；Anthropic Compaction Block 与 OpenAI Responses API `/responses/compact` 已原生提供服务端接口 | 1 次压缩摘要调用，无缝接力后续轮次 |
| Layer 3 | 三层本地文件记忆库 | 跨会话持久化知识管理 | 热索引（约数百字常驻提示词）+ 温主题手册（按需读取）+ 冷归档（本地磁盘，仅溯源检索） | 极低常驻 Token 占用 |
| Layer 4 | 子代理上下文隔离 | 大规模搜索、日志排查、多文件试错 | 为脏活累活开辟独立上下文房间，主线程仅接收约 300 字最终结论，原始过程即刻销毁 | 主窗口零污染 |

---

## 3. 两大隐蔽工程深坑

### 3.1 静默缓存失效与 10x 账单冲击（2026 年底定价）

截至 2026 年 12 月，Anthropic、OpenAI 与 Gemini 三大平台均提供约 **90% 前缀缓存读取折扣（0.1x 基础输入价）**：

- **Anthropic**：5 分钟 TTL 写入 1.25x、读取 0.1x（第 2 次调用即回本）；1 小时 TTL 写入 2x（第 3 次回本）。
- **OpenAI**：超过 1,024 Tokens 自动前缀缓存，读取 0.1x，无写入附加费。
- **Gemini**：隐式缓存默认开启，读取 0.1x；显式缓存按小时计存储费。

对于典型 `100:1` 输入输出比的智能体工作流，缓存命中与失效的账单相差整整 **10 倍**。更危险的是缓存失效属于**静默故障**——接口不报错、回答内容一致，只有账单暴涨。

**真实复盘（2026 年 4 月 Claude Code 事故）**：一项本意为“会话闲置超过 1 小时后清理一次旧思考块”的改动因条件判断缺陷，变成了**每一轮都触发清理**。结果不仅导致智能体变得健忘重复，还连续打穿提示词前缀缓存，造成性能与成本双重雪崩。

### 3.2 循环压缩退化（arXiv:2608.06503，2026 年 8 月）

Min 等人在 AppWorld 长周期任务上的实证研究表明，频繁进行多轮循环全量压缩会削弱近期关键交互的权重，导致动作被阻塞、重复探索旧路径以及多次运行结果不稳定。

**黄金铁律**：系统提示词与工具定义必须作为不可变前缀锁死（Append-Only），优先使用子代理隔离和局部策略，节制触发全量重压。

---

## 4. 明天就能抄的五步实战清单

1. **锁定前缀**：系统提示词与工具定义永远置顶且静态不变，禁止在头部动态插入时间戳或随机 ID。
2. **主动压缩（`/compact`）**：在上下文负载达到 60%–70% 时主动整理压缩，不要等到爆窗报错。
3. **果断清场（`/clear`）**：切换到无关新需求时立刻清空会话重开，杜绝旧报错污染新任务。
4. **及时回滚（`/rewind`）**：发现智能体走偏或改坏代码，立即回退到上一个干净检查点，不要在错误上下文里继续争辩。
5. **脏活外包（Subagent）**：全仓库搜索、长日志分析与外部资料调研一律交由独立子代理执行，主线程只保留精炼结论。

---

## 5. 参考资料

- Context Compaction (Anthropic Context Editing, OpenAI `/responses/compact`, April 2026 Claude Code Postmortem): https://metavert.io/context-compaction
- Context Engineering in 2026 (AI Engineer Talk, Aug 2026): https://ai.engineer/talks/WP3hjUXd918-context-engineering-in-2026-compaction-memory-cost
- Context Rot Explained & LongMemEval (Dec 2026): https://www.spheron.network/blog/context-rot-explained-why-long-context-still-needs-retrieval/
- Prompt Caching Pricing Compared — OpenAI, Anthropic, Gemini (Dec 2026): https://www.spheron.network/blog/prompt-caching-pricing-compared-openai-anthropic-gemini-vs-s/
- Min et al., Empirical Study on Recurrent Compaction (arXiv:2608.06503, Aug 2026)
