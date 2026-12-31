# Antigravity × Astra

Antigravity 负责拆解任务、派工和独立验收。Astra 是独立的 Codex CLI 执行会话，不继承桌面聊天记录。每轮通过项目里的 `.astra/task.md` 和可选的 `.astra/memory.md` 传递上下文。

本仓库采用标准 Antigravity Plugin 结构（根目录含 `plugin.json`，技能位于 `skills/antigravity-astra/`），既可直接作为 **Antigravity 插件**安装，也可单独提取 Skill 到项目级目录使用。

## 前置条件

1. 安装 Node.js 18+ 和独立版 Codex CLI，运行 `codex login`。
2. Windows 建议将用户环境变量 `ASTRA_CODEX_BIN` 指向可信的独立版 `codex.exe` 绝对路径，尤其是 `PATH` 只有 npm 的 `codex.cmd` 或桌面版时。修改环境变量后重启 Antigravity。
3. 如已有旧版全局 `~/.gemini/config/rules/astra.md`，建议只保留一个派工入口，避免重复执行。

## 安装方式

### 方式一：作为 Antigravity 插件安装（推荐）

- 在 Antigravity 的 **Plugins** 管理界面中通过本仓库地址安装；或
- 手动将本仓库克隆/解压到全局插件目录：
  - **Windows**：`%USERPROFILE%\.gemini\config\plugins\antigravity-astra\`
  - **macOS / Linux**：`~/.gemini/config/plugins/antigravity-astra/`
- 确认清单文件路径为 `plugins/antigravity-astra/plugin.json`，技能路径为 `plugins/antigravity-astra/skills/antigravity-astra/SKILL.md`。

### 方式二：作为单项目 Skill 安装

- 将仓库中的 `skills/antigravity-astra/` 复制到目标项目的 `.agents/skills/antigravity-astra/`，确认文件为 `.agents/skills/antigravity-astra/SKILL.md`。

## 快速验收

打开本地项目并发出指令：

> 使用 antigravity-astra，由你规划和验收，让 Astra 创建 proof.txt，内容为 SKILL_OK，核对内容并汇报。

## 运行与安全

从项目根目录调用技能目录下的包装脚本：

```bash
node "<skill-dir>/scripts/astra.cjs" run
```

需先有非空 `.astra/task.md`。`check` 检查 CLI 版本，`read` 使用只读沙箱，`run` 使用工作区写入沙箱。包装器默认在 `.astra/` 写时间戳报告（`read` 也会写报告），追加 `--stdout-only` 可禁用落盘，超时 20 分钟。退出码 `0` 不保证任务通过，必须独立验收。

仅在可信项目中使用。任务、记忆及执行所需的项目内容会传给 Codex，可能消耗账户额度。切勿放入凭据。建议在项目的 `.git/info/exclude` 添加 `/.astra/`。外层终端可能要求单次批准，勿关闭沙箱。Windows 已实测，其他平台未验证。

## 开发验证

运行 `node --test tests/smoke.cjs`，校验 `plugin.json`、Skill 结构与 CLI 包装器（不联网、不调用模型）。真实端到端验收请使用上面的快速验收示例并核对报告。
