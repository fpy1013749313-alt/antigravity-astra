---
name: antigravity-astra
description: Coordinate local coding tasks when the user wants Antigravity to plan, delegate implementation to Astra via Codex CLI, and independently verify or request revisions. 适用于双 Agent 派工、返工和验收。
---

# Antigravity 指挥，Astra 执行

仅在用户指定的本地项目根目录操作。普通问答不派工。若你是接受派工的执行者，直接完成本轮任务，不要递归调用本技能。

1. 先查看项目规则、当前改动和已有测试。确定目标、边界及独立验收方法。保留用户改动。
2. 创建本地 .astra 目录。将本轮目标、允许修改范围、禁止事项、测试命令和验收条件写入 UTF-8 的 .astra/task.md。将已确认决策及进度保存在 .astra/memory.md。不要写入密钥或提交协作文件。一次只派一个任务。
3. 保持项目为工作目录，将下方路径替换为本技能目录下脚本的绝对路径。首次用 check 验证 CLI 版本，分析用 read，实施用 run。若禁止写报告，追加 --stdout-only。
   
   node "<skill-dir>/scripts/astra.cjs" run

4. 等待完成。若外层沙箱阻止配置读取或网络连接，确认未执行、核对脚本和目录后，通过宿主原生审批申请仅本次命令。保留 Codex 内层沙箱。禁止复制凭据或永久放行。被拒、环境仍不可用或状态不明则停止并汇报。
5. 阅读本次标准输出及新生成的 .astra/report-*.md。退出码 0 只代表调用完成。独立检查新增文件、差异和范围，亲自执行验收测试。失败时将证据与修正要求写进下一轮任务，连续三次失败则停止。不要代替 Astra 补做后宣称验收通过。
6. 更新记忆并向用户汇报实际改动、验证证据、未测项和风险。未经授权不提交或发布。
