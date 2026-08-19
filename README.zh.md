# dsh-plugin-session-flow

[English](README.md) | 中文

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

DeepSeek Harness 开源插件：给 Web 会话顶栏加一个 **流程** 标签页。

内置「轨迹」页把整段 JSON、超长路径和一条平铺时间线挤在一起。这个插件按 **轮次** 分组，工具行只留一行摘要，点开才看输入 / 输出 / 耗时。

## 功能

- 按轮次分组，而不是一条无限长的流水账
- 工具行只显示短摘要（`Read · route_health.lua`），默认不摊开 JSON
- 点一行再看输入、输出、耗时和思考
- 顶部有轮次条、搜索和「全部 / 工具 / 模型 / 错误」过滤
- 点一条 **Model** 行，右侧能看到这次调用的规范请求 JSON、流式正文和原始 chunk
- 内置「轨迹」页还在，需要原始账本时可以切回去

DSH **不会**把适配器发往网关的 HTTP 原文落盘。流程页展示的是会话日志能重建的内容：`request/header` 里的 system / tools / 采样参数，加上该次请求之前的 user / assistant / tool 消息，以及 `assistant/chunk` 流。这已经是日志里能拿到的最完整请求与流式响应。

## 安装

需要已安装 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（`dsh`）和 [pnpm](https://pnpm.io)。

```sh
dsh plugin --profile web add github:neo8818/dsh-plugin-session-flow
```

在 `$DSH_HOME/profiles/web/cordis.patch.yml` 里插入这一行（该文件是 YAML 数组）：

```yaml
- insert:
    - id: ui-flow
      name: dsh-plugin-session-flow
```

重启 `dsh web` 并刷新页面。会话顶栏会出现 **流程**，夹在「对话」和「轨迹」之间。

本地开发可以改成路径安装：

```sh
dsh plugin --profile web add /absolute/path/to/dsh-plugin-session-flow
```

## 用法

1. 在 Web GUI 打开一个会话。
2. 切到 **流程**。
3. 用轮次条或过滤器扫一遍，点一行看细节。
4. 在 Model 行里可以复制重建出的请求 JSON 或流式正文，拿到别处复现。

## 结构

| 文件 | 职责 |
| --- | --- |
| `lib/index.js` | Host 空实现，让 Cordis 能把这个包装成 Loader 行 |
| `lib/client.js` | Web：注册 `conversation.view` id `flow`，把 transcript 折成轮次，重建 inspect JSON |

插件本身零运行时依赖。Client 通过 `package.json` 的 `dsh.client` 声明自动进 `/plugins` 图，并等待 `slots`、`sessions`、`conversationEvents`、`conversationViews`。

## 兼容性

针对 DeepSeek Harness `0.1.0-rc.7` 的 Web profile 编写。官方若以后自带按轮次分组的流程页，这个插件就可以卸掉。

## License

[MIT](LICENSE)
