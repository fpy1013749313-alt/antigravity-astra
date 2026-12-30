# Antigravity × Astra

Antigravity 负责拆解任务、派工和独立验收。Astra 是独立的 Codex CLI 执行会话，不继承桌面聊天记录。每轮通过项目里的 .astra/task.md 和可选的 memory.md 传递上下文。

## 安装

1. 安装 Node.js 18+ 和独立版 Codex CLI，运行 `codex login`。Windows 建议把用户环境变量 `ASTRA_CODEX_BIN` 指向可信的独立版 codex.exe 绝对路径，尤其是 PATH 只有 npm 的 codex.cmd 或桌面版时。修改环境后重启 Antigravity。
2. 解压发布包到项目的 `.agents/skills/`，确认文件为 `.agents/skills/antigravity-astra/SKILL.md`。也可将整个仓库克隆到该目录。已有旧版全局 astra.md 时，只保留一个派工入口，避免重复执行。
3. 打开项目并发出指令「使用 antigravity-astra，由你规划和验收，让 Astra 创建 proof.txt，内容为 SKILL_OK，核对内容并汇报。」

## 运行与安全

从项目根目录调用 `node .agents/skills/antigravity-astra/scripts/astra.cjs run`。需先有非空 .astra/task.md。check 检查版本，read 使用只读沙箱，run 使用工作区写入沙箱。包装器默认在 .astra 写时间戳报告，read 也会写报告。追加 --stdout-only 可禁用落盘。超时 20 分钟。退出码 0 不保证任务通过，请独立验收。

仅在可信项目中使用。任务、记忆及执行所需的项目内容会传给 Codex，可能消耗账户额度。切勿放入凭据。建议在项目的 .git/info/exclude 添加 /.astra/。外层终端可能要求单次批准，勿关闭沙箱。Windows 已实测，其他平台未验证。

## 开发验证

运行 `node --test tests/smoke.cjs`，不联网、不调用模型。真实端到端验收请使用上面的示例并核对报告。
