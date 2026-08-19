window.__ModuleLoader__.load({
  id: "dsh-plugin-session-flow",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    const React = require("react");

    const css = `
.dshFlow{--dsh-flow-bottom:calc(var(--dsh-composer-height,152px) + 16px);box-sizing:border-box;width:100%;height:100%;min-height:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);flex-direction:column;display:flex;overflow:hidden}
.dshFlow *{box-sizing:border-box}
.dshFlowBar{z-index:2;flex:none;border-bottom:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);padding:8px 12px 10px;display:flex;flex-direction:column;gap:8px}
.dshFlowStats{display:flex;flex-wrap:wrap;gap:8px 14px;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12)}
.dshFlowStats b{color:var(--dsw-alias-label-primary);font-weight:600}
.dshFlowLanes{display:flex;gap:6px;min-height:28px;overflow:auto hidden}
.dshFlowLane{appearance:none;border:0;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);border-radius:8px;min-width:56px;height:28px;padding:0 8px;display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;font:var(--dsw-font-xxs-12)}
.dshFlowLane[data-on="true"]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dshFlowLane:focus-visible{outline:1px solid var(--dsw-alias-state-business-primary);outline-offset:1px}
.dshFlowLaneMeter{width:28px;height:4px;border-radius:99px;background:var(--dsw-alias-border-l2);overflow:hidden}
.dshFlowLaneMeter>i{display:block;height:100%;background:var(--dsw-alias-state-business-primary)}
.dshFlowFilters{display:flex;align-items:center;gap:8px}
.dshFlowChip{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);border-radius:6px;height:22px;padding:0 8px;cursor:pointer;font:var(--dsw-font-xxs-12)}
.dshFlowChip[data-on="true"],.dshFlowChip:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dshFlowSearch{margin-left:auto;width:min(240px,36%);height:24px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);border-radius:6px;padding:0 8px;font:var(--dsw-font-xxs-12)}
.dshFlowSearch::placeholder{color:var(--dsw-alias-label-caption)}
.dshFlowBody{flex:1;min-height:0;display:flex;overflow:hidden}
.dshFlowList{flex:1;min-width:0;padding:8px 12px var(--dsh-flow-bottom);overflow:auto}
.dshFlowTurn{margin:0 0 14px}
.dshFlowTurnHead{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;padding:6px 0;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12)}
.dshFlowTurnHead button{appearance:none;border:0;background:transparent;color:inherit;cursor:pointer;font:inherit;padding:0}
.dshFlowTurnHead strong{color:var(--dsw-alias-label-primary);font-weight:600}
.dshFlowUser{margin:0 0 8px;padding:8px 10px;border-left:3px solid var(--dsw-alias-state-business-primary);background:var(--dsw-alias-bg-layer-2);border-radius:0 8px 8px 0;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);white-space:pre-wrap;word-break:break-word}
.dshFlowStep{margin:0 0 10px;padding-left:2px}
.dshFlowStepLabel{color:var(--dsw-alias-label-caption);font:var(--dsw-font-xxxs-11);margin:0 0 6px}
.dshFlowRow{width:100%;display:grid;grid-template-columns:18px 64px minmax(0,1fr) auto;align-items:start;gap:8px;padding:6px 8px;border:0;border-radius:8px;background:transparent;color:inherit;text-align:left;cursor:pointer}
.dshFlowRow:hover,.dshFlowRow[data-on="true"]{background:var(--dsw-alias-interactive-bg-hover)}
.dshFlowDot{width:8px;height:8px;margin-top:6px;border-radius:99px;background:var(--dsw-alias-border-l2)}
.dshFlowRow[data-kind="assistant"] .dshFlowDot{background:#8b7cf7}
.dshFlowRow[data-kind="tool"] .dshFlowDot{background:#e3a008}
.dshFlowRow[data-kind="context"] .dshFlowDot{background:#6b8cae}
.dshFlowRow[data-kind="compaction"] .dshFlowDot{background:#9aa0a6}
.dshFlowRow[data-kind="error"] .dshFlowDot,.dshFlowRow[data-state="error"] .dshFlowDot{background:var(--dsw-alias-state-error-primary)}
.dshFlowRow[data-state="running"] .dshFlowDot{background:var(--dsw-alias-state-business-primary)}
.dshFlowKind{color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);padding-top:2px}
.dshFlowSummary{min-width:0;color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);overflow:hidden}
.dshFlowSummary>b{font-weight:600}
.dshFlowOne{display:block;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.dshFlowMeta{color:var(--dsw-alias-label-caption);font:var(--dsw-font-xxxs-11);padding-top:3px;white-space:nowrap}
.dshFlowDetail{width:min(360px,42%);flex:none;border-left:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);display:flex;flex-direction:column;min-height:0}
.dshFlowDetailHead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l2);font:var(--dsw-font-xs-13)}
.dshFlowDetailHead button{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:var(--dsw-font-xxs-12)}
.dshFlowDetailBody{flex:1;min-height:0;padding:10px 12px var(--dsh-flow-bottom);overflow:auto;display:flex;flex-direction:column;gap:12px}
.dshFlowBlock h3{margin:0 0 6px;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-xxs-12);font-weight:600}
.dshFlowBlock pre{margin:0;padding:8px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:var(--dsw-font-xxs-12);white-space:pre-wrap;word-break:break-word;max-height:420px;overflow:auto}
.dshFlowBlock p{margin:6px 0 0}
.dshFlowEmpty{color:var(--dsw-alias-label-caption);font:var(--dsw-font-xs-13);padding:24px 8px}
`;
    const tagId = "dsh-plugin-session-flow/flow.css";
    if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
      const tag = document.createElement("style");
      tag.dataset.plugin = "dsh-plugin-session-flow";
      tag.dataset.pluginCss = tagId;
      tag.textContent = css;
      document.head.appendChild(tag);
    }

    const TOOL_TITLES = {
      bash: "Bash",
      pwsh: "Pwsh",
      read: "Read",
      write: "Write",
      edit: "Edit",
      grep: "Grep",
      glob: "Glob",
      web_search: "Search",
      web_fetch: "Fetch",
      skill: "Skill",
      todo_write: "Todo",
    };

    function firstLine(text) {
      const value = String(text ?? "").replace(/\s+/g, " ").trim();
      if (value === "") return "";
      const cut = value.indexOf("\n");
      return cut === -1 ? value : value.slice(0, cut);
    }

    function clip(text, max) {
      const value = firstLine(text);
      if (value.length <= max) return value;
      return `${value.slice(0, max - 1)}…`;
    }

    function parseArgs(raw) {
      if (typeof raw !== "string" || raw === "") return null;
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }

    function pickString(value, keys) {
      if (value === null || typeof value !== "object") return "";
      for (const key of keys) {
        const item = value[key];
        if (typeof item === "string" && item !== "") return item;
      }
      return "";
    }

    function basename(path) {
      if (typeof path !== "string" || path === "") return "";
      const parts = path.replace(/\\/g, "/").split("/");
      return parts[parts.length - 1] || path;
    }

    function relativize(path, cwd) {
      if (typeof path !== "string" || path === "") return "";
      if (typeof cwd !== "string" || cwd === "") return path;
      const root = cwd.replace(/[/\\]+$/, "");
      if (path.startsWith(`${root}/`) || path.startsWith(`${root}\\`)) return path.slice(root.length + 1);
      return path;
    }

    function blocksText(blocks) {
      if (!Array.isArray(blocks)) return "";
      const parts = [];
      for (const block of blocks) {
        if (!block || typeof block !== "object") continue;
        if ((block.kind === "text" || block.type === "text") && typeof block.text === "string") parts.push(block.text);
      }
      return parts.join("\n").trim();
    }

    function reasoningText(blocks) {
      if (!Array.isArray(blocks)) return "";
      return blocks
        .filter((block) => block && (block.kind === "reasoning" || block.type === "reasoning") && typeof block.text === "string")
        .map((block) => block.text)
        .join("\n")
        .trim();
    }

    function formatMs(ms) {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "";
      if (ms < 1000) return `${Math.round(ms)}ms`;
      if (ms < 60_000) return `${(ms / 1000).toFixed(ms < 10_000 ? 1 : 0)}s`;
      const minutes = Math.floor(ms / 60_000);
      const seconds = Math.round((ms % 60_000) / 1000);
      return `${minutes}m ${seconds}s`;
    }

    function formatClock(time) {
      if (typeof time !== "number" || !Number.isFinite(time) || time <= 0) return "";
      try {
        return new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      } catch {
        return "";
      }
    }

    function toolTitle(name) {
      if (typeof name !== "string" || name === "") return "Tool";
      return TOOL_TITLES[name] ?? name;
    }

    function toolSummary(name, argsRaw, cwd) {
      const args = parseArgs(argsRaw);
      if (name === "read" || name === "write" || name === "edit") {
        const path = pickString(args, ["file_path", "path"]);
        return basename(relativize(path, cwd)) || clip(argsRaw, 48);
      }
      if (name === "bash" || name === "pwsh") {
        return clip(pickString(args, ["command", "description"]) || argsRaw, 72);
      }
      if (name === "grep" || name === "glob") {
        const query = pickString(args, ["pattern", "query"]);
        const include = pickString(args, ["include", "glob"]);
        return include ? `${clip(query, 40)} · ${clip(include, 24)}` : clip(query || argsRaw, 64);
      }
      if (name === "web_search" || name === "web_fetch") {
        return clip(pickString(args, ["query", "url"]) || argsRaw, 64);
      }
      if (name === "skill") {
        return clip(pickString(args, ["name", "skill"]) || argsRaw, 48);
      }
      const first = pickString(args, ["description", "name", "query", "path", "file_path", "command"]);
      return clip(first || argsRaw, 64);
    }

    function usageBits(usage) {
      if (usage === null || typeof usage !== "object") return [];
      const bits = [];
      const input = usage.inputTokens;
      const output = usage.outputTokens;
      const cache = usage.cacheReadTokens;
      const think = usage.reasoningTokens;
      if (typeof input === "number") bits.push(`in ${input}`);
      if (typeof cache === "number" && cache > 0) bits.push(`cache ${cache}`);
      if (typeof output === "number") bits.push(`out ${output}`);
      if (typeof think === "number" && think > 0) bits.push(`think ${think}`);
      return bits;
    }

    function eventId(kind, key) {
      return `${kind}:${key}`;
    }

    function foldFlow(nodes, partial, runningCalls, cwd) {
      const resultByCall = new Map();
      for (const node of nodes) {
        if (node && node.kind === "tool-result") resultByCall.set(node.callId, node);
      }
      const emittedCalls = new Set();
      const turns = [];
      const byTurn = new Map();

      const ensureTurn = (turn) => {
        const key = typeof turn === "number" && turn > 0 ? turn : turns.length === 0 ? 1 : turns[turns.length - 1].turn;
        let bucket = byTurn.get(key);
        if (bucket === undefined) {
          bucket = { turn: key, user: "", events: [], start: null, end: null };
          byTurn.set(key, bucket);
          turns.push(bucket);
        }
        return bucket;
      };

      const stamp = (bucket, time) => {
        if (typeof time !== "number" || !Number.isFinite(time) || time <= 0) return;
        if (bucket.start === null || time < bucket.start) bucket.start = time;
        if (bucket.end === null || time > bucket.end) bucket.end = time;
      };

      const pushEvent = (turn, event) => {
        const bucket = ensureTurn(turn);
        bucket.events.push({ ...event, turn: bucket.turn });
        stamp(bucket, event.time);
      };

      const pushTool = (turn, step, name, argsRaw, result, running) => {
        const callId = result?.callId ?? (running && running.callId) ?? `${name}:${step}`;
        if (emittedCalls.has(callId)) return;
        emittedCalls.add(callId);
        const started = typeof result?.callTime === "number" ? result.callTime : typeof running?.time === "number" ? running.time : result?.time;
        const ended = result && typeof result.time === "number" ? result.time : null;
        const state = running && !result ? "running" : result?.isError ? "error" : result ? "ok" : "ok";
        pushEvent(turn, {
          id: eventId("tool", callId),
          kind: "tool",
          state,
          step,
          time: started ?? ended ?? 0,
          duration: started && ended ? ended - started : null,
          title: toolTitle(name),
          summary: toolSummary(name, argsRaw, cwd),
          input: argsRaw || "",
          output: result ? blocksText(result.content) || (result.isError ? `${result.error?.name ?? "error"}: ${result.error?.code ?? ""}` : "") : "",
          thinking: "",
          usage: [],
          error: Boolean(result?.isError),
        });
      };

      const nextAssistantTurn = (from) => {
        for (let i = from + 1; i < nodes.length; i += 1) {
          const next = nodes[i];
          if (next && next.kind === "assistant" && next.turn > 0) return next.turn;
        }
        return 0;
      };

      let lastTurn = 1;
      for (let nodeIndex = 0; nodeIndex < nodes.length; nodeIndex += 1) {
        const node = nodes[nodeIndex];
        if (!node || typeof node !== "object") continue;
        if (node.kind === "user") {
          let turn = nextAssistantTurn(nodeIndex);
          if (turn === 0) {
            const current = byTurn.get(lastTurn);
            turn = current && (current.user !== "" || current.events.length > 0) ? lastTurn + 1 : (lastTurn || 1);
          }
          lastTurn = turn;
          const bucket = ensureTurn(turn);
          const text = blocksText(node.content);
          bucket.user = bucket.user === "" ? text : `${bucket.user}\n${text}`;
          stamp(bucket, node.time);
          continue;
        }
        if (node.kind === "steering") {
          pushEvent(lastTurn, {
            id: eventId("steer", node.seq),
            kind: "context",
            state: "ok",
            step: 0,
            time: node.time,
            duration: 0,
            title: "Steer",
            summary: clip(blocksText(node.content), 96),
            input: blocksText(node.content),
            output: "",
            thinking: "",
            usage: [],
            error: false,
          });
          continue;
        }
        if (node.kind === "context") {
          const producer = node.provenance && typeof node.provenance === "object" ? node.provenance.producer || node.provenance.role : "Context";
          pushEvent(lastTurn, {
            id: eventId("ctx", node.seq),
            kind: "context",
            state: "ok",
            step: 0,
            time: node.time,
            duration: 0,
            title: String(producer || "Context"),
            summary: clip(blocksText(node.content), 96) || "Context injection",
            input: blocksText(node.content),
            output: "",
            thinking: "",
            usage: [],
            error: false,
          });
          continue;
        }
        if (node.kind === "assistant") {
          lastTurn = node.turn || lastTurn;
          const text = blocksText(node.blocks.filter((block) => !block || block.kind !== "tool-call"));
          const thinking = reasoningText(node.blocks);
          const started = node.timing && typeof node.timing.stepStartTime === "number" ? node.timing.stepStartTime : null;
          const firstToken = node.timing && typeof node.timing.firstTokenTime === "number" ? node.timing.firstTokenTime : null;
          const completed = node.timing && typeof node.timing.completedTime === "number" ? node.timing.completedTime : node.time;
          pushEvent(node.turn, {
            id: eventId("asst", node.seq),
            kind: "assistant",
            state: node.interrupted ? "stopped" : "ok",
            step: node.step || 0,
            time: started ?? node.time,
            duration: started && completed ? completed - started : null,
            title: "Model",
            summary: clip(text, 96) || (thinking ? "Thinking…" : node.interrupted ? "Stopped" : "Model reply"),
            input: "",
            output: text,
            thinking,
            usage: usageBits(node.usage),
            extra: firstToken && started ? `TTFT ${formatMs(firstToken - started)}` : "",
            error: false,
          });
          for (const block of node.blocks) {
            if (!block || block.kind !== "tool-call") continue;
            const result = resultByCall.get(block.callId);
            pushTool(node.turn, node.step || 0, block.name, block.argsRaw, result, null);
          }
          continue;
        }
        if (node.kind === "tool-result") {
          const name = node.call?.name || "tool";
          pushTool(lastTurn, 0, name, node.call?.argsRaw || "", node, null);
          continue;
        }
        if (node.kind === "compaction") {
          pushEvent(lastTurn, {
            id: eventId("compact", node.seq),
            kind: "compaction",
            state: "ok",
            step: 0,
            time: node.time,
            duration: 0,
            title: "Compact",
            summary: node.shadowedItemCount == null ? "Context compacted" : `Replaced ${node.shadowedItemCount} items`,
            input: "",
            output: node.summary || "",
            thinking: "",
            usage: [],
            error: false,
          });
          continue;
        }
        if (node.kind === "turn-error") {
          lastTurn = node.turn || lastTurn;
          pushEvent(node.turn, {
            id: eventId("err", node.seq),
            kind: "error",
            state: "error",
            step: node.step || 0,
            time: node.time,
            duration: 0,
            title: "Error",
            summary: clip(node.message || node.code || "Turn failed", 96),
            input: "",
            output: node.message || "",
            thinking: "",
            usage: [],
            error: true,
          });
          continue;
        }
        if (node.kind === "model-retry") {
          pushEvent(lastTurn, {
            id: eventId("retry", node.seq),
            kind: "error",
            state: node.retryState === "cancelled" ? "stopped" : "ok",
            step: 0,
            time: node.time,
            duration: 0,
            title: "Retry",
            summary: clip(node.message || node.retryState || "Retrying model request", 96),
            input: "",
            output: node.message || "",
            thinking: "",
            usage: [],
            error: node.retryState !== "cancelled",
          });
        }
      }

      if (partial !== null && typeof partial === "object") {
        const text = blocksText((partial.blocks || []).filter((block) => !block || block.kind !== "tool-call"));
        const thinking = reasoningText(partial.blocks);
        pushEvent(partial.turn, {
          id: eventId("partial", `${partial.turn}:${partial.step}`),
          kind: "assistant",
          state: "running",
          step: partial.step || 0,
          time: Date.now(),
          duration: null,
          title: "Model",
          summary: clip(text, 96) || (thinking ? "Thinking…" : "Generating…"),
          input: "",
          output: text,
          thinking,
          usage: [],
          extra: "",
          error: false,
        });
        for (const block of partial.blocks || []) {
          if (!block || block.kind !== "tool-call") continue;
          const result = resultByCall.get(block.callId);
          const running = (runningCalls || []).find((call) => call.callId === block.callId) || null;
          pushTool(partial.turn, partial.step || 0, block.name, block.argsRaw, result, running);
        }
      }

      for (const call of runningCalls || []) {
        pushTool(call.turn || lastTurn, call.step || 0, call.name, call.argsRaw, resultByCall.get(call.callId) || null, call);
      }

      return turns;
    }

    const EMPTY_FLOW_INSPECT = { requests: [] };

    function clonePlain(value) {
      if (value === undefined) return undefined;
      try {
        return JSON.parse(JSON.stringify(value));
      } catch {
        return undefined;
      }
    }

    function cloneBlocks(blocks) {
      if (!Array.isArray(blocks)) return [];
      const out = [];
      for (const block of blocks) {
        if (!block || typeof block !== "object") continue;
        if (block.type === "text") out.push({ type: "text", text: String(block.text ?? "") });
        else if (block.type === "reasoning") out.push({ type: "reasoning", text: String(block.text ?? "") });
        else if (block.type === "tool-call") out.push({
          type: "tool-call",
          id: String(block.id ?? ""),
          name: String(block.name ?? ""),
          arguments: String(block.arguments ?? ""),
        });
        else if (block.type === "tool-result") out.push({
          type: "tool-result",
          toolCallId: String(block.toolCallId ?? ""),
          isError: block.isError === true,
          content: cloneBlocks(block.content),
        });
        else if (block.type === "image") out.push({
          type: "image",
          attachmentId: block.attachment && block.attachment.id !== undefined ? String(block.attachment.id) : "",
        });
        else out.push({ type: String(block.type ?? "unknown") });
      }
      return out;
    }

    function cloneTools(tools) {
      if (!Array.isArray(tools)) return [];
      return tools.map((tool) => ({
        name: String(tool?.name ?? ""),
        description: String(tool?.description ?? ""),
        parameters: clonePlain(tool?.parameters) ?? {},
      }));
    }

    function cloneConfig(config) {
      if (!config || typeof config !== "object") return {};
      const out = {
        provider: String(config.provider ?? ""),
        model: String(config.model ?? ""),
      };
      if (typeof config.reasoningEffort === "string") out.reasoningEffort = config.reasoningEffort;
      if (typeof config.temperature === "number") out.temperature = config.temperature;
      if (typeof config.maxTokens === "number") out.maxTokens = config.maxTokens;
      if (Array.isArray(config.stop)) out.stop = config.stop.map((item) => String(item));
      return out;
    }

    function cloneChunk(chunk) {
      if (!chunk || typeof chunk !== "object") return { type: "unknown" };
      if (chunk.type === "text-delta") return { type: "text-delta", index: chunk.index, text: String(chunk.text ?? "") };
      if (chunk.type === "reasoning-delta") return { type: "reasoning-delta", index: chunk.index, text: String(chunk.text ?? "") };
      if (chunk.type === "tool-call-delta") return {
        type: "tool-call-delta",
        index: chunk.index,
        id: String(chunk.id ?? ""),
        name: chunk.name === undefined ? undefined : String(chunk.name),
        argumentsDelta: String(chunk.argumentsDelta ?? ""),
      };
      if (chunk.type === "block-start") return { type: "block-start", index: chunk.index, blockType: String(chunk.blockType ?? "") };
      if (chunk.type === "block-end") {
        const block = cloneBlocks(chunk.block ? [chunk.block] : [])[0];
        return { type: "block-end", index: chunk.index, ...block === undefined ? {} : { block } };
      }
      if (chunk.type === "usage") return { type: "usage", usage: clonePlain(chunk.usage) };
      if (chunk.type === "finish") return {
        type: "finish",
        reason: clonePlain(chunk.reason),
        ...chunk.replayState === undefined ? {} : { replayState: clonePlain(chunk.replayState) },
      };
      return { type: String(chunk.type ?? "unknown") };
    }

    function appendStreamText(text, chunk) {
      if (chunk.type === "text-delta") return `${text}${chunk.text}`;
      if (chunk.type === "reasoning-delta") return `${text}${chunk.text}`;
      if (chunk.type === "tool-call-delta") return `${text}${chunk.argumentsDelta}`;
      if (chunk.type === "block-start") return `${text}${text === "" ? "" : "\n"}[${chunk.blockType}#${chunk.index}]\n`;
      if (chunk.type === "finish") return `${text}\n[finish ${chunk.reason && chunk.reason.kind ? chunk.reason.kind : "unknown"}]`;
      return text;
    }

    function pretty(value) {
      try {
        return JSON.stringify(value, null, 2);
      } catch {
        return "";
      }
    }

    function flowNode(context, anchorSeq, data) {
      return {
        key: context.key,
        kind: context.kind,
        id: context.id,
        target: "flow",
        anchorSeq,
        location: context.start?.location ?? { kind: "unresolved" },
        data,
      };
    }

    function locationTurn(match) {
      return match.location.kind === "step" || match.location.kind === "turn" ? match.location.turn.turn : 0;
    }

    function locationStep(match) {
      return match.location.kind === "step" ? match.location.step.step : 0;
    }

    const flowHeaderDefinition = {
      kind: "flow-header",
      target: "flow",
      match: (event) => event.type === "request/header" ? { id: String(event.seq), role: "start" } : null,
      start: (_context, match) => ({
        kind: "header",
        seq: match.event.seq,
        time: match.event.time,
        turn: locationTurn(match),
        step: locationStep(match),
        reason: String(match.event.data.reason ?? ""),
        config: cloneConfig(match.event.data.header?.config),
        system: String(match.event.data.header?.system ?? ""),
        tools: cloneTools(match.event.data.header?.tools),
      }),
      update: (context) => context.state,
      buildViewNode: (context) => context.state === undefined ? null : flowNode(context, context.state.seq, context.state),
    };

    const flowMessageDefinition = {
      kind: "flow-message",
      target: "flow",
      match: (event) => {
        if (event.type === "user/message" || event.type === "assistant/message" || event.type === "tool/result") {
          return { id: String(event.seq), role: "start" };
        }
        return null;
      },
      start: (_context, match) => {
        const event = match.event;
        if (event.type === "assistant/message") {
          return {
            kind: "message",
            seq: event.seq,
            role: "assistant",
            content: cloneBlocks(event.data.message?.content),
          };
        }
        if (event.type === "tool/result") {
          return {
            kind: "message",
            seq: event.seq,
            role: "user",
            content: cloneBlocks(event.data.message?.content),
          };
        }
        return {
          kind: "message",
          seq: event.seq,
          role: "user",
          content: cloneBlocks(event.data.content),
        };
      },
      update: (context) => context.state,
      buildViewNode: (context) => context.state === undefined ? null : flowNode(context, context.state.seq, context.state),
    };

    const flowStepDefinition = {
      kind: "flow-step",
      target: "flow",
      match: (event) => {
        if (event.type === "step/start") return { id: `${event.data.turn}:${event.data.step}`, role: "start" };
        if (event.type === "assistant/chunk") return { id: `${event.data.turn}:${event.data.step}`, role: "update" };
        if (event.type === "assistant/message") return { id: `${event.data.turn}:${event.data.step}`, role: "update" };
        if (event.type === "step/end") return { id: `${event.data.turn}:${event.data.step}`, role: "update" };
        return null;
      },
      start: (_context, match) => ({
        kind: "step",
        turn: match.event.data.turn,
        step: match.event.data.step,
        startSeq: match.event.seq,
        startTime: match.event.time,
        chunks: [],
        streamText: "",
        messageSeq: null,
        usage: undefined,
      }),
      update: (context, match) => {
        const state = context.state;
        if (match.event.type === "assistant/chunk") {
          const chunk = cloneChunk(match.event.data.chunk);
          return {
            ...state,
            chunks: [...state.chunks, chunk],
            streamText: appendStreamText(state.streamText, chunk),
          };
        }
        if (match.event.type === "assistant/message") {
          return {
            ...state,
            messageSeq: match.event.seq,
            usage: clonePlain(match.event.data.usage),
          };
        }
        return state;
      },
      publication: (match) => match.event.type === "assistant/chunk" ? "animation-frame" : "immediate",
      buildViewNode: (context) => context.state === undefined ? null : flowNode(context, context.state.startSeq, context.state),
    };

    function assembleFlowSnapshot(nodes) {
      const headers = [];
      const messages = [];
      const steps = [];
      for (const node of nodes) {
        const data = node.data;
        if (!data || typeof data !== "object") continue;
        if (data.kind === "header") headers.push(data);
        else if (data.kind === "message") messages.push(data);
        else if (data.kind === "step") steps.push(data);
      }
      headers.sort((left, right) => left.seq - right.seq);
      messages.sort((left, right) => left.seq - right.seq);
      steps.sort((left, right) => left.startSeq - right.startSeq);
      const requests = [];
      for (const step of steps) {
        const outputSeq = step.messageSeq ?? Number.POSITIVE_INFINITY;
        let header = null;
        for (const candidate of headers) {
          const sameStep = candidate.turn === step.turn && candidate.step === step.step;
          const inStep = candidate.seq >= step.startSeq && candidate.seq < outputSeq;
          if (sameStep || inStep) header = candidate;
        }
        if (header === null) {
          for (const candidate of headers) {
            if (candidate.seq < step.startSeq) header = candidate;
          }
        }
        const cutoff = header ? header.seq : step.startSeq;
        const prior = [];
        for (const message of messages) {
          if (message.seq < cutoff) prior.push({ role: message.role, content: message.content });
        }
        const config = header ? header.config : {};
        const request = {
          provider: config.provider || undefined,
          model: config.model || undefined,
          stream: true,
          ...config.reasoningEffort ? { reasoningEffort: config.reasoningEffort } : {},
          ...config.temperature === undefined ? {} : { temperature: config.temperature },
          ...config.maxTokens === undefined ? {} : { maxTokens: config.maxTokens },
          ...config.stop ? { stop: config.stop } : {},
          ...header && header.system ? { system: header.system } : {},
          ...header && header.tools.length > 0 ? { tools: header.tools } : {},
          messages: prior,
        };
        const streamNdjson = step.chunks.map((chunk) => JSON.stringify(chunk)).join("\n");
        requests.push({
          turn: step.turn,
          step: step.step,
          startSeq: step.startSeq,
          headerSeq: header ? header.seq : null,
          request,
          requestText: pretty(request),
          streamText: step.streamText,
          streamNdjson,
          chunkCount: step.chunks.length,
          usage: step.usage,
        });
      }
      return { requests };
    }

    class FlowSnapshotBuilder {
      nodes = new Map();
      empty = EMPTY_FLOW_INSPECT;
      replace(input) {
        this.nodes = new Map(input.nodes.map((node) => [node.key, node]));
        return assembleFlowSnapshot([...this.nodes.values()]);
      }
      apply(input) {
        for (const node of input.upserts) this.nodes.set(node.key, node);
        return assembleFlowSnapshot([...this.nodes.values()]);
      }
    }

    function registerFlowInspect(ctx) {
      ctx.conversationEvents.register(flowHeaderDefinition);
      ctx.conversationEvents.register(flowMessageDefinition);
      ctx.conversationEvents.register(flowStepDefinition);
      ctx.conversationViews.register({
        target: "flow",
        create: () => new FlowSnapshotBuilder(),
      });
    }

    function contentFromUnknown(blocks) {
      if (!Array.isArray(blocks)) return [];
      if (blocks.some((block) => block && (block.type || block.kind))) {
        return blocks.map((block) => {
          if (!block || typeof block !== "object") return { type: "unknown" };
          const type = block.type || (block.kind === "tool-call" ? "tool-call" : block.kind);
          if (type === "text") return { type: "text", text: String(block.text ?? "") };
          if (type === "reasoning") return { type: "reasoning", text: String(block.text ?? "") };
          if (type === "tool-call") return {
            type: "tool-call",
            id: String(block.id ?? block.callId ?? ""),
            name: String(block.name ?? ""),
            arguments: String(block.arguments ?? block.argsRaw ?? ""),
          };
          if (type === "tool-result") return {
            type: "tool-result",
            toolCallId: String(block.toolCallId ?? block.callId ?? ""),
            isError: block.isError === true,
            content: contentFromUnknown(block.content),
          };
          if (type === "image") return { type: "image" };
          return { type: String(type ?? "unknown") };
        });
      }
      return [];
    }

    function historyBefore(nodes, turn, step) {
      const messages = [];
      for (const node of nodes || []) {
        if (!node || typeof node !== "object") continue;
        if (node.kind === "assistant") {
          if ((node.turn || 0) > turn || ((node.turn || 0) === turn && (node.step || 0) >= step)) break;
          messages.push({
            role: "assistant",
            content: contentFromUnknown(node.blocks),
          });
          continue;
        }
        if (node.kind === "user" || node.kind === "steering" || node.kind === "context") {
          messages.push({
            role: "user",
            content: contentFromUnknown(node.content),
          });
          continue;
        }
        if (node.kind === "tool-result") {
          messages.push({
            role: "user",
            content: [{
              type: "tool-result",
              toolCallId: String(node.callId ?? ""),
              isError: node.isError === true,
              content: contentFromUnknown(node.content),
            }],
          });
        }
      }
      return messages;
    }

    function mergeInspectRequest(inspect, event, nodes) {
      if (event.kind !== "assistant") return null;
      const turn = event.turn || 0;
      const step = event.step || 0;
      const rows = inspect && inspect.requests ? inspect.requests : [];
      let row = null;
      for (const candidate of rows) {
        if (candidate.turn === turn && candidate.step === step) row = candidate;
      }
      const messages = historyBefore(nodes, turn, step);
      const base = row && row.request ? { ...row.request } : { stream: true };
      const request = { ...base, messages };
      if (request.provider === undefined) delete request.provider;
      if (request.model === undefined) delete request.model;
      return {
        turn,
        step,
        startSeq: row ? row.startSeq : null,
        headerSeq: row ? row.headerSeq : null,
        request,
        requestText: pretty(request),
        streamText: row ? row.streamText : "",
        streamNdjson: row ? row.streamNdjson : "",
        chunkCount: row ? row.chunkCount : 0,
        usage: row ? row.usage : undefined,
      };
    }

    function copyText(text) {
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    }

    function matchesFilter(event, filter, query) {
      if (filter === "tools" && event.kind !== "tool") return false;
      if (filter === "errors" && !event.error && event.state !== "error") return false;
      if (filter === "model" && event.kind !== "assistant") return false;
      if (query === "") return true;
      const hay = `${event.title} ${event.summary} ${event.input} ${event.output} ${event.thinking}`.toLowerCase();
      return hay.includes(query);
    }

    function FlowView(props) {
      const useSession = props.useSession;
      const useSessions = props.useSessions;
      const sessionId = props.sessionId;
      const cwd = useSessions((list) => list.byId[sessionId]?.cwd);
      const slice = useSession((snapshot) => ({
        nodes: snapshot.nodes,
        partial: snapshot.partial,
        runningCalls: snapshot.runningCalls,
        running: snapshot.running,
        hasMore: snapshot.hasMore,
        loadingOlder: snapshot.loadingOlder,
        inspect: snapshot.views.get("flow") ?? EMPTY_FLOW_INSPECT,
      }));
      const turns = React.useMemo(
        () => foldFlow(slice.nodes || [], slice.partial, slice.runningCalls || [], cwd),
        [slice.nodes, slice.partial, slice.runningCalls, cwd],
      );
      const [filter, setFilter] = React.useState("all");
      const [query, setQuery] = React.useState("");
      const [selectedId, setSelectedId] = React.useState(null);
      const [collapsed, setCollapsed] = React.useState({});
      const q = query.trim().toLowerCase();

      const stats = React.useMemo(() => {
        let tools = 0;
        let errors = 0;
        let models = 0;
        for (const turn of turns) {
          for (const event of turn.events) {
            if (event.kind === "tool") tools += 1;
            if (event.kind === "assistant") models += 1;
            if (event.error || event.state === "error") errors += 1;
          }
        }
        return { turns: turns.length, tools, errors, models };
      }, [turns]);

      const visibleTurns = React.useMemo(() => {
        return turns
          .map((turn) => ({
            ...turn,
            events: turn.events.filter((event) => matchesFilter(event, filter, q)),
          }))
          .filter((turn) => turn.user !== "" || turn.events.length > 0);
      }, [turns, filter, q]);

      const selected = React.useMemo(() => {
        for (const turn of turns) {
          for (const event of turn.events) {
            if (event.id === selectedId) return event;
          }
        }
        return null;
      }, [turns, selectedId]);
      const selectedRequest = selected === null ? null : mergeInspectRequest(slice.inspect, selected, slice.nodes);

      const maxEvents = Math.max(1, ...turns.map((turn) => turn.events.length));

      return React.createElement(
        "div",
        { className: "dshFlow" },
        React.createElement(
          "div",
          { className: "dshFlowBar" },
          React.createElement(
            "div",
            { className: "dshFlowStats" },
            React.createElement("span", null, React.createElement("b", null, stats.turns), " 轮"),
            React.createElement("span", null, React.createElement("b", null, stats.models), " 次模型"),
            React.createElement("span", null, React.createElement("b", null, stats.tools), " 次工具"),
            React.createElement("span", null, React.createElement("b", null, stats.errors), " 个错误"),
            slice.running ? React.createElement("span", null, "进行中") : null,
          ),
          React.createElement(
            "div",
            { className: "dshFlowLanes", "aria-label": "Turns" },
            turns.map((turn) => React.createElement(
              "button",
              {
                key: turn.turn,
                type: "button",
                className: "dshFlowLane",
                "data-on": String(!collapsed[turn.turn]),
                onClick: () => {
                  const node = document.getElementById(`dsh-flow-turn-${turn.turn}`);
                  if (node) node.scrollIntoView({ block: "start", behavior: "smooth" });
                },
              },
              React.createElement("span", null, `T${turn.turn}`),
              React.createElement("span", { className: "dshFlowLaneMeter" }, React.createElement("i", {
                style: { width: `${Math.max(12, (turn.events.length / maxEvents) * 100)}%` },
              })),
            )),
          ),
          React.createElement(
            "div",
            { className: "dshFlowFilters" },
            [["all", "全部"], ["tools", "工具"], ["model", "模型"], ["errors", "错误"]].map(([id, label]) => React.createElement(
              "button",
              {
                key: id,
                type: "button",
                className: "dshFlowChip",
                "data-on": String(filter === id),
                onClick: () => setFilter(id),
              },
              label,
            )),
            React.createElement("input", {
              className: "dshFlowSearch",
              value: query,
              placeholder: "搜索流程",
              onChange: (event) => setQuery(event.target.value),
            }),
          ),
        ),
        React.createElement(
          "div",
          { className: "dshFlowBody" },
          React.createElement(
            "div",
            { className: "dshFlowList" },
            slice.hasMore ? React.createElement(
              "button",
              {
                type: "button",
                className: "dshFlowChip",
                disabled: slice.loadingOlder,
                onClick: () => {
                  const loadOlder = props.loadOlder;
                  if (typeof loadOlder === "function") loadOlder();
                },
              },
              slice.loadingOlder ? "正在加载更早记录…" : "加载更早记录",
            ) : null,
            visibleTurns.length === 0 ? React.createElement("div", { className: "dshFlowEmpty" }, "这一页还没有可展示的流程。") : null,
            visibleTurns.map((turn) => {
              const hidden = collapsed[turn.turn] === true;
              const steps = [];
              for (const event of turn.events) {
                const stepKey = event.step > 0 ? event.step : 0;
                const last = steps[steps.length - 1];
                if (last && last.step === stepKey) last.events.push(event);
                else steps.push({ step: stepKey, events: [event] });
              }
              return React.createElement(
                "section",
                { key: turn.turn, className: "dshFlowTurn", id: `dsh-flow-turn-${turn.turn}` },
                React.createElement(
                  "div",
                  { className: "dshFlowTurnHead" },
                  React.createElement("button", {
                    type: "button",
                    onClick: () => setCollapsed((current) => ({ ...current, [turn.turn]: !hidden })),
                  }, hidden ? "▸" : "▾"),
                  React.createElement("strong", null, `第 ${turn.turn} 轮`),
                  React.createElement("span", null, `${turn.events.length} 步`),
                  turn.start ? React.createElement("span", null, formatClock(turn.start)) : null,
                  turn.start && turn.end ? React.createElement("span", null, formatMs(turn.end - turn.start)) : null,
                ),
                hidden ? null : React.createElement(
                  React.Fragment,
                  null,
                  turn.user ? React.createElement("div", { className: "dshFlowUser" }, clip(turn.user, 280) || turn.user) : null,
                  steps.map((group) => React.createElement(
                    "div",
                    { key: `${turn.turn}:${group.step}`, className: "dshFlowStep" },
                    group.step > 0 ? React.createElement("div", { className: "dshFlowStepLabel" }, `Step ${group.step}`) : null,
                    group.events.map((event) => React.createElement(
                      "button",
                      {
                        key: event.id,
                        type: "button",
                        className: "dshFlowRow",
                        "data-kind": event.kind,
                        "data-state": event.state,
                        "data-on": String(selectedId === event.id),
                        onClick: () => setSelectedId(event.id === selectedId ? null : event.id),
                      },
                      React.createElement("span", { className: "dshFlowDot" }),
                      React.createElement("span", { className: "dshFlowKind" }, event.title),
                      React.createElement(
                        "span",
                        { className: "dshFlowSummary" },
                        React.createElement("span", { className: "dshFlowOne" }, event.summary || event.title),
                      ),
                      React.createElement("span", { className: "dshFlowMeta" }, event.duration == null ? (event.state === "running" ? "…" : "") : formatMs(event.duration)),
                    )),
                  )),
                ),
              );
            }),
          ),
          selected ? React.createElement(
            "aside",
            { className: "dshFlowDetail" },
            React.createElement(
              "div",
              { className: "dshFlowDetailHead" },
              React.createElement("strong", null, selected.title),
              React.createElement("button", { type: "button", onClick: () => setSelectedId(null) }, "关闭"),
            ),
            React.createElement(
              "div",
              { className: "dshFlowDetailBody" },
              React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "摘要"),
                React.createElement("pre", null, selected.summary || selected.title),
              ),
              selected.extra || selected.usage.length > 0 ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "计量"),
                React.createElement("pre", null, [selected.extra, selected.usage.join(" · ")].filter(Boolean).join("\n")),
              ) : null,
              selected.thinking ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "思考"),
                React.createElement("pre", null, selected.thinking),
              ) : null,
              selected.input ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "输入"),
                React.createElement("pre", null, selected.input),
              ) : null,
              selected.output ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "输出"),
                React.createElement("pre", null, selected.output),
              ) : null,
              selectedRequest ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "规范请求 JSON"),
                React.createElement("button", { type: "button", className: "dshFlowChip", onClick: () => copyText(selectedRequest.requestText) }, "复制"),
                React.createElement("pre", null, selectedRequest.requestText),
                React.createElement("p", { className: "dshFlowMeta" }, "从会话日志重建（system / messages / tools / 采样参数）。适配器发往网关时还可能改字段名，HTTP 原文不会落盘。"),
              ) : null,
              selectedRequest && selectedRequest.streamText ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, "流式正文"),
                React.createElement("button", { type: "button", className: "dshFlowChip", onClick: () => copyText(selectedRequest.streamText) }, "复制"),
                React.createElement("pre", null, selectedRequest.streamText),
              ) : null,
              selectedRequest && selectedRequest.streamNdjson ? React.createElement("div", { className: "dshFlowBlock" },
                React.createElement("h3", null, `流式 chunk（${selectedRequest.chunkCount}）`),
                React.createElement("button", { type: "button", className: "dshFlowChip", onClick: () => copyText(selectedRequest.streamNdjson) }, "复制"),
                React.createElement("pre", null, selectedRequest.streamNdjson),
              ) : null,
            ),
          ) : null,
        ),
      );
    }

    const inject = ["slots", "sessions", "conversationEvents", "conversationViews"];
    function apply(ctx) {
      registerFlowInspect(ctx);
      ctx.slots.inject("conversation.view", () => ctx.slots.register({
        name: "conversation.view",
        id: "flow",
        order: 5,
        label: "流程",
        inject: (sessionId) => {
          const session = ctx.sessions.binding(sessionId)?.session;
          return {
            loadOlder: () => session === undefined ? Promise.resolve() : session.loadOlder(),
          };
        },
      }, FlowView));
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  },
});
