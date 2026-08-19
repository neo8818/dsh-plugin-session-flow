# dsh-plugin-session-flow

English | [中文](README.zh.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A DeepSeek Harness plugin that adds a **Flow** tab (`流程`) to the Web session chrome.

The built-in Trajectory page dumps raw JSON, long paths, and a flat timeline into one scroll. This plugin groups the same session by **turn**, shows a one-line summary per tool, and opens input / output / timing only when you click a row.

## Features

- Turns instead of one endless ledger
- Tool rows stay short (`Read · route_health.lua`); JSON stays collapsed
- Click a row for input, output, duration, and thinking
- Turn strip, search, and All / Tools / Model / Errors filters
- Click a **Model** row to inspect the reconstructed request JSON, streamed text, and raw chunks
- Built-in Trajectory stays available when you need the original ledger

DSH does **not** persist the adapter's outbound HTTP. Flow rebuilds what the session log can recover: `request/header` system / tools / sampling, the user / assistant / tool messages before that call, and the `assistant/chunk` stream. That is the most complete request and stream the log contains.

## Install

Requires [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) and [pnpm](https://pnpm.io).

```sh
dsh plugin --profile web add github:neo8818/dsh-plugin-session-flow
```

Insert this row into `$DSH_HOME/profiles/web/cordis.patch.yml` (that file is a YAML array):

```yaml
- insert:
    - id: ui-flow
      name: dsh-plugin-session-flow
```

Restart `dsh web` and refresh the page. The session top bar gains **流程**, between Conversation and Trajectory.

For local development, install from a path instead:

```sh
dsh plugin --profile web add /absolute/path/to/dsh-plugin-session-flow
```

## Usage

1. Open a session in the Web GUI.
2. Switch to **流程**.
3. Use the turn strip or filters to scan; click a row for details.
4. On a Model row, copy the reconstructed request JSON or the stream if you need to replay it elsewhere.

## Layout

| File | Role |
| --- | --- |
| `lib/index.js` | Host no-op so Cordis can mount the package |
| `lib/client.js` | Web: register `conversation.view` id `flow`, fold the transcript into turns, rebuild inspect JSON |

The plugin has no runtime dependencies. The client half enters the `/plugins` graph through the `dsh.client` declaration in `package.json` and waits on `slots`, `sessions`, `conversationEvents`, and `conversationViews`.

## Compatibility

Written against the DeepSeek Harness `0.1.0-rc.7` Web profile. If the product later ships its own turn-grouped Flow tab, this plugin can be removed.

## License

[MIT](LICENSE)
