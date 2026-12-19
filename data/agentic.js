window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-nitro-mcp",
    "tier": "free",
    "tag": "MCP SERVER",
    "title": {
      "hu": "Nitro Edge MCP JSON-RPC Szerver",
      "en": "Nitro Edge MCP JSON-RPC Server",
      "zh": "Nitro 边缘 MCP JSON-RPC 服务器"
    },
    "summary": {
      "hu": "Zod-validált MCP végpont `server/api/mcp.post.ts`-ben.",
      "en": "Zod-validated MCP endpoint inside `server/api/mcp.post.ts`.",
      "zh": "内置于 `server/api/mcp.post.ts` 的 Zod 校验 MCP 端点。"
    },
    "code": "import { z } from \"zod\";\n\nconst RpcSchema = z.object({\n  id: z.union([z.string(), z.number()]),\n  method: z.enum([\"tools/list\", \"tools/call\"]),\n  params: z.object({ name: z.string(), arguments: z.record(z.unknown()).optional() }).optional()\n});\n\nexport default defineEventHandler(async (event) => {\n  const { id, method, params } = await readValidatedBody(event, RpcSchema.parse);\n  if (method === \"tools/list\") {\n    return { jsonrpc: \"2.0\", id, result: { tools: [{ name: \"weather_desk\", description: \"Null-safe station check\" }] } };\n  }\n  return { jsonrpc: \"2.0\", id, result: { content: [{ type: \"text\", text: `Tool ${params?.name} OK` }] } };\n});",
    "manifest": "export default defineNuxtConfig({\n  future: { compatibilityVersion: 4 },\n  typescript: { strict: true, typeCheck: true },\n  routeRules: { \"/api/mcp\": { headers: { \"cache-control\": \"no-store\" } } }\n});",
    "agentsMd": "# AGENTS.md — Vue 3.5 & Nuxt 4 MCP\n- Validate all Nitro POST bodies with `readValidatedBody`.\n- Never place user state in module-level `ref()`.\n- Verify every change with `npx nuxi typecheck && npx vitest run`.",
    "flow": {
      "hu": [
        "1. MCP kliens POST /api/mcp",
        "2. readValidatedBody + Zod",
        "3. Allowlist tool futtatás",
        "4. JSON-RPC 2.0 válasz"
      ],
      "en": [
        "1. MCP client POSTs /api/mcp",
        "2. readValidatedBody + Zod",
        "3. Run allowlisted tool",
        "4. Return JSON-RPC 2.0 response"
      ],
      "zh": [
        "1. MCP 客户端请求 POST /api/mcp",
        "2. readValidatedBody + Zod 校验",
        "3. 执行白名单工具",
        "4. 返回 JSON-RPC 2.0 响应"
      ]
    }
  },
  {
    "id": "bp-vue-sse",
    "tier": "free",
    "tag": "STREAMING AGENT",
    "title": {
      "hu": "Vue 3.5 Élő SSE Ágens Composable",
      "en": "Vue 3.5 Live SSE Agent Composable",
      "zh": "Vue 3.5 实时 SSE 智能体组合函数"
    },
    "summary": {
      "hu": "UTF-8 biztonságos streaming + `AbortController` leállítás Vue 3.5-ben.",
      "en": "UTF-8 safe streaming with `AbortController` cancellation in Vue 3.5.",
      "zh": "支持 UTF-8 安全解码与 `AbortController` 中断的 Vue 3.5 流式组合函数。"
    },
    "code": "export function useNitroAgent() {\n  const output = ref(\"\");\n  const busy = ref(false);\n  let ac: AbortController | null = null;\n  async function run(prompt: string) {\n    ac?.abort(); ac = new AbortController();\n    busy.value = true; output.value = \"\";\n    const res = await fetch(\"/api/agent\", { method: \"POST\", body: JSON.stringify({ prompt }), signal: ac.signal });\n    const dec = new TextDecoder();\n    for await (const chunk of res.body as any) {\n      output.value += dec.decode(chunk, { stream: true });\n    }\n    busy.value = false;\n  }\n  return { output, busy, run, stop: () => ac?.abort() };\n}",
    "manifest": "export default defineNuxtConfig({\n  runtimeConfig: { openaiApiKey: \"\", public: { apiBase: \"/api\" } }\n});",
    "agentsMd": "# AGENTS.md — Streaming Vue Client\n- Always pass `{ stream: true }` to `TextDecoder.decode`.\n- Abort active streams inside `onUnmounted`.",
    "flow": {
      "hu": [
        "1. useNitroAgent().run(prompt)",
        "2. Nitro streamText válasz",
        "3. UTF-8 chunk dekódolás",
        "4. Reaktív Vue frissítés + Stop"
      ],
      "en": [
        "1. useNitroAgent().run(prompt)",
        "2. Nitro streams tokens",
        "3. Decode UTF-8 chunks",
        "4. Reactive Vue UI + Stop control"
      ],
      "zh": [
        "1. 调用 useNitroAgent().run(prompt)",
        "2. Nitro 流式返回 token",
        "3. 安全解码 UTF-8 分块",
        "4. 响应式渲染与 Stop 控制"
      ]
    }
  },
  {
    "id": "bp-vuetsc-heal",
    "tier": "free",
    "tag": "SELF-HEALING",
    "title": {
      "hu": "`nuxi typecheck` + Vitest Öngyógyító",
      "en": "`nuxi typecheck` + Vitest Self-Healer",
      "zh": "`nuxi typecheck` + Vitest 自愈引擎"
    },
    "summary": {
      "hu": "Sablon-szintű `vue-tsc` diagnosztika visszacsatolása ágens-ciklusba.",
      "en": "Feed template-level `vue-tsc` diagnostics back into your coding agent loop.",
      "zh": "将模板级 `vue-tsc` 诊断信息反馈给编程智能体闭环。"
    },
    "code": "import { execFile } from \"node:child_process\";\nimport { promisify } from \"node:util\";\nconst run = promisify(execFile);\n\nexport async function verifyNuxtApp(cwd: string) {\n  try {\n    await run(\"npx\", [\"nuxi\", \"typecheck\"], { cwd });\n    await run(\"npx\", [\"vitest\", \"run\"], { cwd });\n    return { ok: true, stderr: \"\" };\n  } catch (e: any) {\n    return { ok: false, stderr: String(e.stderr || e.message) };\n  }\n}",
    "manifest": "export default defineNuxtConfig({ typescript: { strict: true, typeCheck: true } });",
    "agentsMd": "# AGENTS.md — vue-tsc Self-Healing\n- Cap repair loops at 3 iterations.\n- Never suppress errors with `@ts-ignore`.",
    "flow": {
      "hu": [
        "1. Ágens szerkeszti a .vue fájlt",
        "2. nuxi typecheck (vue-tsc)",
        "3. vitest run",
        "4. Hiba esetén célzott javítás"
      ],
      "en": [
        "1. Agent edits .vue SFC",
        "2. Run nuxi typecheck (vue-tsc)",
        "3. Run vitest",
        "4. Patch from diagnostics if red"
      ],
      "zh": [
        "1. 智能体编辑 .vue 文件",
        "2. 运行 nuxi typecheck (vue-tsc)",
        "3. 运行 vitest 测试",
        "4. 失败时依据诊断自动修复"
      ]
    }
  },
  {
    "id": "bp-pro-nitro-rag",
    "tier": "pro",
    "tag": "PRO VECTOR RAG",
    "title": {
      "hu": "[PRO] Nitro Unstorage Vektor RAG",
      "en": "[PRO] Nitro Unstorage Vector RAG",
      "zh": "[PRO] Nitro Unstorage 向量 RAG"
    },
    "summary": {
      "hu": "Redis/KV-kompatibilis lokális vektor-tár és forrás-idézetek.",
      "en": "Redis/KV-portable vector cache with grounded citation payloads.",
      "zh": "跨 Redis/KV 便携的向量缓存与可核验引用载荷。"
    },
    "code": "export default defineEventHandler(async (event) => {\n  const { queryVec } = await readBody(event);\n  const store = useStorage(\"rag\");\n  const index = (await store.getItem<Array<{ id: string; vec: number[]; text: string }>>(\"chunks\")) ?? [];\n  const hits = index\n    .map((c) => ({ id: c.id, text: c.text, score: cosine(c.vec, queryVec) }))\n    .sort((a, b) => b.score - a.score)\n    .slice(0, 3);\n  return { hits };\n});",
    "manifest": "export default defineNuxtConfig({\n  nitro: { storage: { rag: { driver: \"fs\", base: \"./.data/rag\" } } }\n});",
    "agentsMd": "# AGENTS.md — Pro Nitro RAG\n- Always return chunk `id` and `score` for UI citations.\n- Scope keys by tenant in multi-tenant deployments.",
    "flow": {
      "hu": [
        "1. Kérdés vektorizálása",
        "2. useStorage('rag') beolvasás",
        "3. Top-3 koszinusz rangsorolás",
        "4. Idézett Vue forráskártyák"
      ],
      "en": [
        "1. Embed incoming query",
        "2. Load index from useStorage('rag')",
        "3. Rank Top-3 by cosine score",
        "4. Render grounded Vue citations"
      ],
      "zh": [
        "1. 对查询生成向量",
        "2. 从 useStorage('rag') 加载索引",
        "3. 计算 Top-3 余弦相似度",
        "4. 渲染带来源引用的 Vue 卡片"
      ]
    }
  },
  {
    "id": "bp-pro-nuxt-auditor",
    "tier": "pro",
    "tag": "PRO AUDITOR",
    "title": {
      "hu": "[PRO] Autonóm Nuxt 4 Repo Auditor + Stripe",
      "en": "[PRO] Autonomous Nuxt 4 Repo Auditor + Stripe",
      "zh": "[PRO] 自治 Nuxt 4 代码库审计器与 Stripe"
    },
    "summary": {
      "hu": "Zero-trust Nitro audit pipeline Stripe jogosultság-ellenőrzéssel.",
      "en": "Zero-trust Nitro audit pipeline gated by verified Stripe entitlements.",
      "zh": "结合 Stripe 权益校验的零信任 Nitro 审计流水线。"
    },
    "code": "export default defineEventHandler(async (event) => {\n  const user = await requireProSession(event);\n  const { subdir } = await readValidatedBody(event, AuditReqSchema.parse);\n  const safePath = assertWorkspaceChild(process.cwd(), subdir);\n  const report = await verifyNuxtApp(safePath);\n  return { auditor: user.id, subdir, green: report.ok, stderr: report.stderr };\n});",
    "manifest": "export default defineNuxtConfig({\n  extends: [\"@ngd/academy-core-layer\"],\n  runtimeConfig: { stripeSecretKey: \"\", stripeWebhookSecret: \"\" }\n});",
    "agentsMd": "# AGENTS.md — Pro Nuxt Auditor\n- Verify Pro session on server before launching audit jobs.\n- Enforce allowlisted commands and workspace path confinement.",
    "flow": {
      "hu": [
        "1. Szerveroldali Pro session ellenőrzés",
        "2. Workspace sandbox kapu",
        "3. vue-tsc + Vitest futtatás",
        "4. Élő SSE jelentés"
      ],
      "en": [
        "1. Server-side Pro session check",
        "2. Workspace path sandbox",
        "3. Execute vue-tsc + Vitest",
        "4. Stream live audit summary"
      ],
      "zh": [
        "1. 服务端 Pro 会话校验",
        "2. 工作区路径沙箱守卫",
        "3. 执行 vue-tsc 与 Vitest",
        "4. 流式输出审计报告"
      ]
    }
  }
];
